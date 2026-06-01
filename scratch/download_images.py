import urllib.request
import os

def download_image(url, filename):
    print(f"Downloading {url} to {filename}...")
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req) as response:
            with open(filename, 'wb') as out_file:
                out_file.write(response.read())
        print(f"Successfully downloaded {filename}")
    except Exception as e:
        print(f"Error downloading {url}: {e}")

if __name__ == "__main__":
    os.makedirs("public/images", exist_ok=True)
    
    # Image 1 (Horizontal)
    url_1 = "https://lh3.googleusercontent.com/p/AF1QipNgVlG8u5YsG2XXEez607PLe4EYB64VcQJcYj_T=w1200"
    download_image(url_1, "public/images/glam_glow_interior_1.png")
    
    # Image 2 (Vertical)
    url_2 = "https://lh3.googleusercontent.com/p/AF1QipPvyTa6T9fh02nT4XwK3Ht2e2mayQKPxxMDN_Ni=w1200"
    download_image(url_2, "public/images/glam_glow_interior_2.png")
