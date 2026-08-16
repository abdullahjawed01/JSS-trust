# Production VPS Deployment Guide — Jagvandan Sewa Sansthan

This document provides complete instructions for deploying, hosting, and maintaining **Jagvandan Sewa Sansthan (JSS Trust)** on a Linux Virtual Private Server (VPS) at **https://jsstrustindia.org**.

---

## 1. VPS System Requirements

- **OS**: Ubuntu 20.04 / 22.04 LTS or Debian 11 / 12 (64-bit)
- **CPU**: 1 vCPU (minimum)
- **RAM**: 1 GB RAM (minimum, 2 GB recommended)
- **Disk Space**: 10 GB SSD
- **Access**: Root access or Sudo privileges via SSH

---

## 2. DNS & Domain Setup

Before running the automated deployment script, ensure your domain DNS is configured:

| Record Type | Host / Name | Value / Target | TTL |
| :--- | :--- | :--- | :--- |
| **A Record** | `@` / `jsstrustindia.org` | `<YOUR_VPS_PUBLIC_IP>` | Auto / 300s |
| **A Record** | `www` | `<YOUR_VPS_PUBLIC_IP>` | Auto / 300s |

*Replace `<YOUR_VPS_PUBLIC_IP>` with the IPv4 address of your VPS.*

---

## 3. How to Deploy (One-Command Automated Setup)

1. **Upload or Clone Project to VPS**:
   ```bash
   git clone https://github.com/your-username/jss-trust-website.native.git /tmp/jss-trust
   cd /tmp/jss-trust
   ```

2. **Make `deploy.sh` Executable**:
   ```bash
   chmod +x deploy.sh
   ```

3. **Execute One-Command Deployment Script**:
   ```bash
   sudo ./deploy.sh
   ```

### What `deploy.sh` Automates:
- Installs `nginx`, `certbot`, `python3-certbot-nginx`, `curl`, `git`, `ufw`, and `node.js` if missing.
- Installs project dependencies and builds production assets via `npm run build`.
- Deploys static build to site-specific directory: `/var/www/jsstrustindia.org`.
- Configures Nginx block at `/etc/nginx/sites-available/jsstrustindia.org` with SPA fallback, gzip compression, asset caching, and HTTP security headers.
- Verifies DNS resolution for `jsstrustindia.org`.
- Configures Let's Encrypt SSL certificate automatically using Certbot with HTTP->HTTPS redirection.
- Configures UFW firewall rules safely (allowing SSH port 22, HTTP port 80, HTTPS port 443).
- Performs automated local health checks and outputs a deployment status summary.

---

## 4. Environment & Nginx Configuration

### Nginx Configuration File Location
- **Active Config**: `/etc/nginx/sites-available/jsstrustindia.org`
- **Symlink**: `/etc/nginx/sites-enabled/jsstrustindia.org`
- **Web Root**: `/var/www/jsstrustindia.org`

### Useful Server Management Commands

#### Nginx Commands
- Test configuration syntax:
  ```bash
  sudo nginx -t
  ```
- Reload Nginx (zero downtime):
  ```bash
  sudo systemctl reload nginx
  ```
- Check Nginx service status:
  ```bash
  sudo systemctl status nginx
  ```
- View Nginx error logs:
  ```bash
  sudo tail -f /var/log/nginx/error.log
  ```
- View Nginx access logs:
  ```bash
  sudo tail -f /var/log/nginx/access.log
  ```

#### SSL Certificate Commands (Certbot)
- Test automatic SSL certificate renewal (dry run):
  ```bash
  sudo certbot renew --dry-run
  ```
- Renew SSL certificates manually:
  ```bash
  sudo certbot renew
  ```
- View active SSL certificate details:
  ```bash
  sudo certbot certificates
  ```

---

## 5. How to Update / Redeploy the Website

When you make changes to the codebase and want to redeploy:

```bash
cd /path/to/jss-trust-website
git pull origin main
sudo ./deploy.sh
```

Because `deploy.sh` is **idempotent**, running it multiple times is safe and fast. It will rebuild assets, update `/var/www/jsstrustindia.org`, reload Nginx, and preserve existing SSL certificates and unrelated websites.

---

## 6. Troubleshooting & Common Issues

### Issue 1: DNS not pointing to VPS yet
- **Symptom**: `deploy.sh` displays a warning that DNS isn't pointing to the server IP.
- **Fix**: Update domain A records at your domain registrar. Wait 5-10 minutes for DNS propagation, then run:
  ```bash
  sudo certbot --nginx -d jsstrustindia.org -d www.jsstrustindia.org
  ```

### Issue 2: 404 error on page refresh
- **Fix**: Nginx configuration requires SPA fallback (`try_files $uri $uri/ /index.html;`). Verify that `/etc/nginx/sites-available/jsstrustindia.org` includes `try_files $uri $uri/ /index.html;` and run `sudo systemctl reload nginx`.

### Issue 3: Permission Denied on build files
- **Fix**: Reset directory ownership to Nginx's `www-data` user:
  ```bash
  sudo chown -R www-data:www-data /var/www/jsstrustindia.org
  sudo chmod -R 755 /var/www/jsstrustindia.org
  ```

---

## 7. SEO & Production Deliverables Summary

- **Production URL**: `https://jsstrustindia.org`
- **Sitemap**: `https://jsstrustindia.org/sitemap.xml`
- **Robots Directives**: `https://jsstrustindia.org/robots.txt`
- **JSON-LD Schemas**: NGO, Organization, WebSite, Breadcrumbs, FAQ, Emergency Service
- **Open Graph / Twitter Cards**: Configured for WhatsApp, Facebook, LinkedIn, X, Telegram previews
- **Image Optimization**: WebP formats with fallback picture tags, high LCP priority, and lazy loading
