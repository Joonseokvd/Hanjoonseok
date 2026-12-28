# Hanjoonseok.com

The live website is maintained in Joonseokvd/Hanjoonseok, main branch.
Preserve the existing layout, project filters, and Korean/English switching when adding work.

## Images

- All newly added website images must be WebP and compressed for web delivery.
- Use `python3 scripts/optimize-images.py INPUT... --output OUTPUT_DIRECTORY` before uploading images. Requires Pillow.
- Keep original photos untouched. Preserve aspect ratio, orientation, and colors; do not crop or retouch unless requested.
- Default full images: longest edge at most 1600 px, WebP quality 82 (reduce only when needed to stay within 350 KiB). Thumbnails: longest edge 800 px, quality 80, at most 120 KiB.
- Arrange book photography from front cover to interior spreads to details.
- Include correct intrinsic dimensions, descriptive alt text, and lazy loading for below-the-fold images.
- Add English descriptions and workMetadata entries so new projects appear in filters and language switching.
