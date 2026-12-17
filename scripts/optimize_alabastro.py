from pathlib import Path
from PIL import Image, ImageOps

source_dir = Path(r'C:\Users\Paulo\Desktop\Arquitetura\Projetos Paulo\01 - Projetos\32 - Melissa e Maycon\07 - Imagens 3D Cliente\Site')
root = Path(__file__).resolve().parents[1] / 'public/assets/images'
for number in ('01', '02', '03', '04'):
    source = source_dir / f'{number}.png'
    with Image.open(source) as original:
        full = ImageOps.exif_transpose(original).convert('RGB')
        full.thumbnail((1920, 1920), Image.Resampling.LANCZOS)
        for folder, picture, quality in (
            ('portifolio', full, 90),
            ('portifolio-card', ImageOps.fit(full, (720, 900), method=Image.Resampling.LANCZOS), 85),
        ):
            target = root / folder / 'residencia-alabastro' / f'{number}.webp'
            target.parent.mkdir(parents=True, exist_ok=True)
            picture.save(target, 'WEBP', quality=quality, method=6)
            print(f'{folder}/{number}: {target.stat().st_size:,} bytes')
