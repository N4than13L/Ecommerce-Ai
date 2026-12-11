/**
 * True when the value can be used as an `<img>` source: an absolute `http(s)`
 * URL or a root-relative path served from `public/`, such as
 * `/images/products/tee-1.webp`. Any other string is a `[FOTO: ...]` marker.
 */
export function isImageSource(value: string | undefined): boolean {
  return value !== undefined && /^(https?:\/\/|\/)/.test(value);
}
