# Photos

Everything new is **webp**. ImageMagick (`magick`) is installed on botel; `cwebp` is not.

## Sizes used so far

| What | Where | Size | Typical weight |
|---|---|---|---|
| Cover of an article without a gallery | `public/articles/<event>_<year>.webp` | 1280×720 or 1600×900 (16:9) | 15–360 kB |
| Gallery photo | `public/gallery/<event>_<year>/<n>.webp` | longer side 1280 (1280×960 / 960×1280) | 40–350 kB |
| Gallery cover | `public/gallery/<event>_<year>/thumb.webp` | 1280×720 (16:9 crop) | ~200 kB |

Directory and file names: lowercase, `_` between words, no diacritics (`strasidelny_les_2026`). Gallery
photos are numbered `1.webp … N.webp` in the order they should appear.

## Convert

Work on copies; untrusted downloads go to their own empty directory.

```bash
# gallery: auto-rotate by EXIF, longer side 1280, strip metadata (GPS!), quality 80
mkdir -p public/gallery/<dir>
i=1; for f in <src>/*.jpg; do
  magick "$f" -auto-orient -resize '1280x1280>' -strip -quality 80 "public/gallery/<dir>/$i.webp"; i=$((i+1))
done

# 16:9 cover/thumb from one photo (centre crop; use -gravity north to keep heads)
magick <src>/best.jpg -auto-orient -resize '1280x720^' -gravity center -extent 1280x720 -strip -quality 80 \
  public/gallery/<dir>/thumb.webp
```

Check: `python3 -c "from PIL import Image; print(Image.open('<file>').size)"` and `du -h`. The limit is **400 kB
(400 000 bytes) per file**; if a photo is above it, convert it again from the original with `-quality 75`, then `70`.
Aim well below the limit, the repo stores every image forever.

`corepack yarn check:images` (`scripts/check-images.mjs`, also run by the `lint` job in CI) goes through every
`/articles/…` and `/gallery/…` image path in `articles/`, `components/` and `pages/` and fails when the file does
not exist in `public/` (letter case matters) or is above the limit. Unreferenced files are not checked.

## Selecting photos

- 9–18 photos per gallery; galleries render in rows of 3, so a multiple of 3 looks best.
- Tiles are cropped to 3:2 with focus at 30 % from the top, so portrait photos lose top and bottom — avoid
  portraits where the subject is at the edge.
- Pick a variety (overview, people, details); drop blurred, duplicate and unflattering ones.
- Privacy: no photos where children are the identifiable main subject unless the input says it is fine; no
  documents, licence plates or screens with personal data.
- The cover (`thumb.webp` / article image) should be the most telling photo, readable at small size.

## Lazy loading

`Gallery` and `Video` set `loading="lazy"` themselves. A poster written as a plain `<img>` in an article needs
`loading="lazy"` by hand. On `/novinky/` the first two thumbnails load at once and the rest lazily; thumbnails are
cropped to 16:9.

## Gallery markup

```tsx
<Gallery title={"Fotky"} srcs={[
    "/gallery/<dir>/1.webp",
    "/gallery/<dir>/2.webp",
    // ...
]}/>
```

Generate the list instead of typing it:
`ls public/gallery/<dir> | grep -v thumb | sort -n | sed 's|.*|    "/gallery/<dir>/&",|'`
