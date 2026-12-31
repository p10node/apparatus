/** Bỏ dấu (mọi ngôn ngữ chữ Latin, gồm cả đ của tiếng Việt) và hạ chữ thường, để tìm kiếm không phân biệt dấu. */
export function fold(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();
}
