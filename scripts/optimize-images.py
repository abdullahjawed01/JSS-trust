import os
from PIL import Image

def optimize_images():
    base_dir = os.path.join(os.path.dirname(__file__), '..', 'public', 'assets')
    works_dir = os.path.join(base_dir, 'works')

    dirs_to_process = [base_dir, works_dir]

    total_original_bytes = 0
    total_new_bytes = 0

    for directory in dirs_to_process:
        for filename in os.listdir(directory):
            filepath = os.path.join(directory, filename)
            if os.path.isfile(filepath):
                ext = os.path.splitext(filename)[1].lower()
                if ext in ['.jpg', '.jpeg', '.png']:
                    orig_size = os.path.getsize(filepath)
                    total_original_bytes += orig_size

                    webp_name = os.path.splitext(filename)[0] + '.webp'
                    webp_path = os.path.join(directory, webp_name)

                    try:
                        with Image.open(filepath) as img:
                            if img.mode in ("RGBA", "P") and ext in ['.jpg', '.jpeg']:
                                img = img.convert("RGB")

                            max_dim = 1600
                            if img.width > max_dim or img.height > max_dim:
                                img.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)

                            img.save(webp_path, 'WEBP', quality=82, optimize=True)
                            new_size = os.path.getsize(webp_path)
                            total_new_bytes += new_size
                            print(f"Optimized: {filename} ({orig_size//1024} KB) -> {webp_name} ({new_size//1024} KB)")
                    except Exception as e:
                        print(f"Failed to optimize {filename}: {e}")

    print(f"\nOptimization complete!")
    print(f"Original total size: {total_original_bytes / (1024*1024):.2f} MB")
    print(f"WebP total size: {total_new_bytes / (1024*1024):.2f} MB")

if __name__ == '__main__':
    optimize_images()
