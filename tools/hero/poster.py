"""Writes web/poster/poster-1600.webp and poster-800.webp from src/hero/poster.png (Pillow).
shortcut: WebP only (this Pillow has no AVIF encoder); add an AVIF <source> when one is available."""
from PIL import Image
im = Image.open('src/hero/poster.png').convert('RGB')
for w in (1600, 800):
    im.resize((w, w * 9 // 16), Image.LANCZOS).save(f'web/poster/poster-{w}.webp', quality=78, method=6)
    print(w, 'ok')
