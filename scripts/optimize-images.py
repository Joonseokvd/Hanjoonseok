#!/usr/bin/env python3
"""Create quality-first WebP copies from originals (requires Pillow)."""
import argparse
from pathlib import Path
import shutil
from PIL import Image, ImageOps


def optimize(source, destination, max_edge=None):
    source, destination = Path(source), Path(destination)
    if source.resolve() == destination.resolve():
        raise ValueError('Output must not overwrite an input.')
    destination.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(source) as original:
        # A supplied WebP needs no additional lossy generation for full-size use.
        if original.format == 'WEBP' and (max_edge is None or max(original.size) <= max_edge):
            shutil.copyfile(source, destination)
            return original.size, destination.stat().st_size
        image = ImageOps.exif_transpose(original)
        image = image.convert('RGBA' if 'A' in image.getbands() else 'RGB')
        if max_edge is not None:
            image.thumbnail((max_edge, max_edge), Image.Resampling.LANCZOS)
        options = {'icc_profile': original.info['icc_profile']} if original.info.get('icc_profile') else {}
        # Responsive copies are lossless after resizing, preserving dark gradients
        # and fine lettering without a fixed byte limit or repeated quality loss.
        image.save(destination, 'WEBP', lossless=True, method=6, exact=True, **options)
        if original.format == 'WEBP' and destination.stat().st_size >= source.stat().st_size * .85:
            shutil.copyfile(source, destination)
            return original.size, destination.stat().st_size
        return image.size, destination.stat().st_size


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('inputs', nargs='+', type=Path)
    parser.add_argument('--output', required=True, type=Path)
    parser.add_argument('--thumbnail', action='store_true')
    parser.add_argument('--max-edge', type=int, default=None, help='Preferred edge for a smaller lossless copy; preserve original if it is already more efficient.')
    args = parser.parse_args()
    if args.max_edge is not None and args.max_edge < 1:
        parser.error('--max-edge must be positive.')
    if args.thumbnail and args.max_edge is not None:
        parser.error('Choose --thumbnail or --max-edge.')
    outputs = [args.output / (source.stem + '.webp') for source in args.inputs]
    if len(set(path.resolve() for path in outputs)) != len(outputs):
        parser.error('Input stems must be unique.')
    if any(output.resolve() in {source.resolve() for source in args.inputs} for output in outputs):
        parser.error('Output must not overwrite an input.')
    for source, output in zip(args.inputs, outputs):
        size, length = optimize(source, output, 800 if args.thumbnail else args.max_edge)
        print(f'{output}: {size[0]} × {size[1]}, {length / 1024:.1f} KiB')
