/** Strips diacritics (any Latin-script language, including the Vietnamese đ) and lowercases, so that search ignores accents. */
export function fold(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();
}
