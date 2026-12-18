# Destria Group Inc. — Official Brand Asset Implementation

## Source of truth

- **Company:** DESTRIA GROUP INC.
- **Web:** https://destriagroup.com/
- **Repository:** https://github.com/OphireumTechnology/Destriagroup
- **Approved image from project owner:** `DestriaGrouplogo(1).webp`, 1254 × 1254 pixels, RGBA.
- **Artwork:** circular midnight-navy corporate seal with executive-gold double border, interlocking **DG** monogram, **DESTRIA** at top, **GROUP INC.** at bottom.
- **Design rule:** The artwork must not be recreated, recolored, re-lettered, replaced with DT/DTI, stretched or clipped.

The official logo differs from the decorative DG monogram in the README's technology banner. That banner is concept art only.

## Current repository integration

The inspected code references the single canonical existing asset:

`public/images/branding/destria-official-logo.png`

Known references:
- `index.html` favicon.
- `src/components/common/Header.tsx` corporate navigation.
- `src/components/common/Footer.tsx` footer lockup.
- `src/components/public/HomePage.tsx` homepage content.
- `src/components/portal/CommandCenterLayout.tsx` enterprise workspace.
- `src/utils/assetPath.ts` constructs base-aware public resource paths.

**Important:** Updating the README does not overwrite that PNG. A correct **binary upload** is required to replace the actual website artwork.

## Asset migration — production checklist

1. Back up the current `destria-official-logo.png` through version control.
2. Verify the uploaded 1254 × 1254 WebP dimensions and true circular alpha channel.
3. Preserve its source bytes at `public/images/branding/destria-group-original.webp`.
4. Convert directly from the exact source using Lanczos resampling and alpha preservation.
5. Replace `public/images/branding/destria-official-logo.png` with a clean compatible PNG.
6. Generate favicon and touch icons from the same approved source, removing unnecessary outer transparency **only if** doing so does not crop the double circular border.
7. Verify that each referenced URL is served correctly under the configured Vite `BASE_URL`.
8. Confirm the logo appears unchanged in header, homepage, footer, portal and browser icon.
9. Confirm accessibility text is descriptive and decorative instances have appropriate empty alt text when accompanying text repeats the name.
10. Run `npm run lint`, `npm run build`, review responsive screenshots, and verify deployment.

## Proposed additional production assets

```text
public/images/branding/
  destria-official-logo.png         # Canonical backwards-compatible path
  destria-group-original.webp      # Byte-exact user supplied source
  destria-group-1024.png
  destria-group-512.png
  destria-group-192.png
  destria-group-32.png
  favicon.ico
  apple-touch-icon.png
```

Additional sizes may be created if the application actually uses them; avoid unnecessary duplicates.

## Responsive guidance

The source logo is square and must use `object-fit: contain`.

| Surface | Suggested visual size |
| --- | --- |
| Desktop navigation | 48–68 CSS pixels |
| Mobile navigation | 40–48 CSS pixels |
| Enterprise command center | 40–56 CSS pixels |
| Footer | 56–80 CSS pixels |
| Favicon | 16 and 32 pixels |
| Home feature display | 120–260 CSS pixels |

Treat values as starting points rather than rigid requirements. Check actual layouts, including 320px width, for collisions and clipping.

## Design palette

The existing website design tokens are `#101D35` (navy), `#0A1324` (dark navy), `#C5A46D` (executive gold), `#E2CE9E` (light gold), `#F5F7FA` (platinum). Use the artwork's original pixel colors for the emblem itself, rather than forcing palette values onto the image.

## Image provenance and integrity

Retain a SHA-256 digest of the uploaded original and derivative metadata in the final implementation report. Do not claim that an SVG wrapper embedding an image is editable vector artwork.

Do not modify historic signed corporate documents, unrelated brands, authentication code or production database records.

## Release status

- **README and animated showcase:** added to source control.
- **Original brand binary replacement:** not completed by documentation changes; confirm the exact image's GitHub blob and new file SHA before calling it done.
- **Website verification:** must be performed against the deployed site.

An authorized maintainer can use the supplied replacement asset bundle and push it using a binary-capable Git workflow. Update this document after the binary commit and live verification.
