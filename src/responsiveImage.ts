const RESPONSIVE_ROOTS = ["/project-visuals/", "/project-shots/"];

function variantBase(src: string) {
  if (!RESPONSIVE_ROOTS.some((root) => src.startsWith(root))) return null;
  const extension = src.lastIndexOf(".");
  if (extension < src.lastIndexOf("/")) return null;
  return src.slice(0, extension);
}

/** Responsive WebP candidates, with the original file retained as the fallback. */
export function responsiveImageSet(src: string) {
  const base = variantBase(src);
  return base ? `${base}-960.webp 960w, ${base}-1600.webp 1600w` : undefined;
}

/** Use the compact desktop candidate for canvas-driven image effects. */
export function optimizedImageSource(src: string, width: 960 | 1600 = 1600) {
  const base = variantBase(src);
  return base ? `${base}-${width}.webp` : src;
}
