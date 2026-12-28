#!/usr/bin/env python3
"""Create web-ready WebP copies without modifying the input files (requires Pillow)."""
import argparse
from pathlib import Path
from PIL import Image, ImageOps


def optimize(source, destination, max_edge=1600, quality=82, max_kib=350):
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert('RGB')
        image.thumbnail((max_edge, max_edge), Image.Resampling.LANCZOS)
        destination = Path(destination)
        destination.parent.mkdir(parents=True, exist_ok=True)
        while True:
            image.save(destination, 'WEBP', quality=quality, method=6)
            if destination.stat().st_size <= max_kib * 1024:
                break
            if quality > 72:
                quality = max(72, quality - 5)
            else:
                image.thumbnail((int(image.width * .9), int(image.height * .9)), Image.Resampling.LANCZOS)
        return image.size, destination.stat().st_size


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('inputs', nargs='+', type=Path)
    parser.add_argument('--output', required=True, type=Path)
    parser.add_argument('--thumbnail', action='store_true')
    args = parser.parse_args()
    outputs = [args.output / (source.stem + '.webp') for source in args.inputs]
    if len(set(path.resolve() for path in outputs)) != len(outputs):
        parser.error('Input stems must be unique.')
    if any(output.resolve() in {source.resolve() for source in args.inputs} for output in outputs):
        parser.error('Output must not overwrite an input.')
    for source, output in zip(args.inputs, outputs):
        size, length = optimize(source, output, 800 if args.thumbnail else 1600,
                                80 if args.thumbnail else 82, 120 if args.thumbnail else 350)
        print(f'{output}: {size[0]} × {size[1]}, {length / 1024:.1f} KiB')
