"""Encode the two scene renders with Pillow and FFmpeg's libaom encoder."""
import subprocess
from PIL import Image

for name, width in [('1600', 1600), ('800', 800), ('tall', 780)]:
    source = 'poster-tall' if name == 'tall' else 'poster'
    im = Image.open(f'src/hero/{source}.png').convert('RGB')
    im.thumbnail((width, im.height), Image.LANCZOS)
    dest = f'web/poster/poster-{name}'
    im.save(dest + '.webp', quality=83, method=6)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24',
                    '-s', f'{im.width}x{im.height}', '-i', '-', '-pix_fmt', 'yuv420p',
                    '-c:v', 'libaom-av1', '-still-picture', '1', '-crf', '29',
                    '-cpu-used', '5', dest + '.avif'], input=im.tobytes(), check=True)
