/**
 * Open Graph preview image.
 *
 * A page-level `openGraph` block replaces the root layout's block wholesale
 * rather than merging into it, so every page that declares its own title and
 * description also has to restate the image. Without this, every share of
 * /emr, /pricing, /blog and the rest renders as bare text with no preview,
 * because only `/` inherits the image from the layout.
 *
 * The alt text is written per page where the image is genuinely page-specific;
 * this is the site-wide fallback.
 */
export const ogImage = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'CodeByte — hospital EMR software for Nigeria',
}