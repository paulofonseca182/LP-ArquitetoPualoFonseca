from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1] / 'public/assets/images'
images = {
    'paulo-bio-perfil.png': 800,
    'bio-whatsapp-fachada-182.png': 1280,
    'bio-instagram-piscina.png': 1280,
    'hero-paulo-fonseca.png': 1920,
    'hero-paulo-fonseca-02.png': 1920,
    'hero-paulo-fonseca-03.png': 1920,
}
for name, max_size in images.items():
    source = root / name
    with Image.open(source) as original:
        result = ImageOps.exif_transpose(original).convert('RGB')
        result.thumbnail((max_size, max_size), Image.Resampling.LANCZOS)
        target = source.with_suffix('.webp')
        result.save(target, 'WEBP', quality=90, method=6)
        print(f'{name}: {source.stat().st_size:,} -> {target.stat().st_size:,} bytes; {result.size}')
