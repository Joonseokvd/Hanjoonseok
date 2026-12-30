# Hanjoonseok.com

The live website is maintained in Joonseokvd/Hanjoonseok, main branch.
Preserve the existing layout, project filters, and Korean/English switching when adding work.

## Main page URL

- `index.html` is the authoritative work index, served at `https://hanjoonseok.com/`.
- All home navigation and category links must point to `/`, preserving filter query strings.
- `work.html` is a compatibility redirect to `/`, retaining both query strings and URL fragments. Do not put the work grid back there.
- When adding or reordering projects, edit `index.html`.

## Images

- Prioritize the user's supplied image quality. Do not enforce fixed per-image byte caps or repeatedly lower quality to hit a size target.
- Full-size supplied WebP images must be copied byte-for-byte from the original upload; preserve resolution, color, gradients, and lettering. Never upscale or enhance them synthetically.
- Use `python3 scripts/optimize-images.py INPUT... --output OUTPUT_DIRECTORY` for full-size assets. With no resizing, WebP inputs are preserved exactly. Other inputs are converted to lossless WebP.
- Generate resized responsive WebP variants from the original with `--max-edge 960`, and thumbnails with `--thumbnail` (800 px maximum). Resized derivatives use lossless WebP to avoid additional compression artifacts.
- Include a responsive derivative only when it saves meaningful bytes versus the full-size original. Serve `srcset` and accurate `sizes`; use full-size sources for high-density displays.
- Use lazy loading below the fold and eager loading only for the first visible image. Keep filenames versioned so quality changes do not reuse cached compressed images.
- Keep original uploads untouched. Preserve aspect ratio, orientation and color profiles; do not crop or retouch unless requested.
- Arrange book photography from front cover to interior spreads to details. Include intrinsic dimensions and descriptive alt text.
- Preserve project order, category filters, Korean/English switching and English descriptions when editing work.

## Videos

- Optimize uploaded videos for web playback before publishing. Prefer H.264 MP4 with `yuv420p` and `+faststart` for short photographic or process animations; select GIF only when it is suitable for the content and file size.
- Preserve the source duration and aspect ratio. Use a WebP poster, intrinsic dimensions, inline playback and native controls. Short silent process loops may autoplay muted; pause them outside the viewport and respect reduced-motion preferences.
- Keep original uploads untouched. Never add music unless requested.

