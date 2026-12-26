export function slugify(text) {
  return text.toLowerCase().trim().replaceAll(/\s+/g, "-");
}
