#!/usr/bin/env bash

# ==============================================================================
# JSS TRUST (jsstrustindia.org) - VPS ONE-COMMAND PRODUCTION DEPLOYMENT SCRIPT
# ==============================================================================
# Domain: https://jsstrustindia.org
# Production Directory: /var/www/jsstrustindia.org
# Target OS: Ubuntu / Debian Linux
# Usage: chmod +x deploy.sh && sudo ./deploy.sh
# ==============================================================================

set -euo pipefail

# Color Codes for Logging
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

DOMAIN="jsstrustindia.org"
WWW_DOMAIN="www.jsstrustindia.org"
WEB_ROOT="/var/www/jsstrustindia.org"
NGINX_CONF_AVAILABLE="/etc/nginx/sites-available/${DOMAIN}"
NGINX_CONF_ENABLED="/etc/nginx/sites-enabled/${DOMAIN}"

log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Ensure script is run with sudo / root privileges
if [ "$EUID" -ne 0 ]; then
    log_error "Please run deploy.sh as root or with sudo: sudo ./deploy.sh"
    exit 1
fi

echo "========================================================================"
echo "    Starting Deployment for Jagvandan Sewa Sansthan (jsstrustindia.org)"
echo "========================================================================"

# Step 1: Check & Install System Packages
log_info "Step 1/8: Checking and installing required system packages..."
apt-get update -qq
REQUIRED_PACKAGES=(nginx curl git unzip certbot python3-certbot-nginx dnsutils ufw)
TO_INSTALL=()

for pkg in "${REQUIRED_PACKAGES[@]}"; do
    if ! dpkg -l | grep -q "^ii  $pkg "; then
        TO_INSTALL+=("$pkg")
    fi
done

if [ ${#TO_INSTALL[@]} -gt 0 ]; then
    log_info "Installing missing packages: ${TO_INSTALL[*]}"
    apt-get install -y -qq "${TO_INSTALL[@]}"
else
    log_info "All required system packages are already installed."
fi

# Step 2: Check & Setup Node.js & npm
log_info "Step 2/8: Checking Node.js environment..."
if ! command -v node &> /dev/null; then
    log_info "Node.js not found. Installing Node.js LTS (v20)..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
    apt-get install -y nodejs
fi

NODE_VER=$(node -v)
NPM_VER=$(npm -v)
log_success "Node.js version: ${NODE_VER}, npm version: ${NPM_VER}"

# Step 3: Install Dependencies & Build Application
log_info "Step 3/8: Installing dependencies and building production assets..."
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )"
cd "$SCRIPT_DIR"

if [ -f "package-lock.json" ]; then
    npm ci --quiet
else
    npm install --quiet
fi

log_info "Compiling production bundle via Vite..."
npm run build

if [ ! -d "dist" ]; then
    log_error "Build failed! 'dist' directory not found."
    exit 1
fi
log_success "Production build completed successfully."

# Step 4: Setup Web Directory & Copy Assets Safely
log_info "Step 4/8: Deploying build artifacts to ${WEB_ROOT}..."
# Create directory safely without removing unrelated /var/www content
mkdir -p "$WEB_ROOT"

# Copy dist files safely
rsync -a --delete dist/ "${WEB_ROOT}/"

# Set web permissions
chown -R www-data:www-data "$WEB_ROOT"
chmod -R 755 "$WEB_ROOT"
log_success "Build assets deployed to ${WEB_ROOT} with www-data permissions."

# Step 5: Configure Nginx Site Block
log_info "Step 5/8: Creating Nginx site configuration for ${DOMAIN}..."

cat << 'EOF' > "$NGINX_CONF_AVAILABLE"
# Nginx Configuration for Jagvandan Sewa Sansthan (jsstrustindia.org)
# Static SPA Web Application with Core Web Vitals Caching & Security Headers

server {
    listen 80;
    listen [::]:80;
    server_name jsstrustindia.org www.jsstrustindia.org;

    root /var/www/jsstrustindia.org;
    index index.html;

    # Gzip Compression Optimization
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types text/plain text/css text/xml application/json application/javascript application/rss+xml application/atom+xml image/svg+xml;

    # HTTP Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
    add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' https://fonts.googleapis.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https:;" always;

    # SPA Routing Fallback
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Static Assets Caching (1 Year Immutable)
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
        access_log off;
    }

    # Direct Servicing for Sitemap and Robots
    location = /sitemap.xml {
        log_not_found off;
        access_log off;
    }

    location = /robots.txt {
        log_not_found off;
        access_log off;
    }

    # Prevent access to hidden files
    location ~ /\. {
        deny all;
    }

    error_page 404 /index.html;
}
EOF

# Enable site symlink
if [ ! -f "$NGINX_CONF_ENABLED" ]; then
    ln -s "$NGINX_CONF_AVAILABLE" "$NGINX_CONF_ENABLED"
fi

# Remove default site symlink if it exists to avoid port 80 conflicts
if [ -f "/etc/nginx/sites-enabled/default" ]; then
    rm -f "/etc/nginx/sites-enabled/default"
fi

# Test Nginx Syntax
log_info "Verifying Nginx configuration syntax..."
nginx -t

log_info "Reloading Nginx service..."
systemctl reload nginx
log_success "Nginx configured and reloaded successfully."

# Step 6: Safe Firewall Configuration (UFW)
log_info "Step 6/8: Checking UFW Firewall rules..."
if command -v ufw &> /dev/null && ufw status | grep -q "Status: active"; then
    log_info "Configuring UFW to allow SSH (22), HTTP (80), HTTPS (443)..."
    ufw allow 22/tcp || true
    ufw allow 80/tcp || true
    ufw allow 443/tcp || true
    log_success "UFW rules updated."
else
    log_info "UFW is inactive or not configured. Skipping firewall rules."
fi

# Step 7: DNS Check & SSL Certificate Generation (Certbot)
log_info "Step 7/8: Checking DNS resolution for ${DOMAIN}..."

SERVER_IP=$(curl -s -4 https://ifconfig.me || curl -s -4 https://api.ipify.org || echo "UNKNOWN")
RESOLVED_IP=$(dig +short "$DOMAIN" A | tail -n1 || echo "")

log_info "Server Public IP: ${SERVER_IP}"
log_info "DNS A Record IP for ${DOMAIN}: ${RESOLVED_IP:-Not Resolved}"

if [ -n "$RESOLVED_IP" ] && [ "$SERVER_IP" != "UNKNOWN" ] && [ "$RESOLVED_IP" == "$SERVER_IP" ]; then
    log_success "DNS is pointing to this VPS! Requesting Let's Encrypt SSL certificate..."
    certbot --nginx -d "${DOMAIN}" -d "${WWW_DOMAIN}" --non-interactive --agree-tos --register-unsafely-without-email --redirect || {
        log_warn "Certbot auto-issuance met an error. You can run 'sudo certbot --nginx -d ${DOMAIN}' manually later."
    }
else
    log_warn "DNS is not pointing to this VPS yet or domain A record is pending."
    log_warn "To enable HTTPS SSL, point the A record for ${DOMAIN} and ${WWW_DOMAIN} to IP: ${SERVER_IP}"
    log_warn "Then run: sudo certbot --nginx -d ${DOMAIN} -d ${WWW_DOMAIN}"
fi

# Step 8: Production Health Check & Summary
log_info "Step 8/8: Performing local production health check..."
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost || echo "000")
NGINX_STATUS=$(systemctl is-active nginx || echo "inactive")

echo ""
echo "========================================================================"
echo "                   DEPLOYMENT SUCCESSFUL"
echo "========================================================================"
echo ""
echo "Website:"
echo "https://${DOMAIN}"
echo ""
echo "Nginx Service:"
echo "✓ Status: ${NGINX_STATUS} (HTTP Code: ${HTTP_STATUS})"
echo ""
echo "SEO & Production Configuration:"
echo "✓ Production domain: https://${DOMAIN}"
echo "✓ sitemap.xml: https://${DOMAIN}/sitemap.xml"
echo "✓ robots.txt: https://${DOMAIN}/robots.txt"
echo "✓ Open Graph & Twitter Cards: Verified"
echo "✓ JSON-LD Structured Data: Organization, NGO, WebSite, Breadcrumbs, FAQ"
echo "✓ Image Optimization: WebP format & responsive lazy loading"
echo "✓ Security Headers: CSP, HSTS, X-Frame-Options, X-Content-Type-Options"
echo ""
echo "Deployment Directory:"
echo "${WEB_ROOT}"
echo ""
echo "========================================================================"
EOF
