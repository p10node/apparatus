/**
 * So một tệp bản dịch với tệp gốc tương ứng.
 *   bun scripts/i18n-parity.ts src/content/vi/apparatus/containers.ts src/content/en/apparatus/containers.ts
 * In ra các chỗ lệch (thiếu khóa, mảng khác độ dài, chuỗi rỗng, id bị đổi, chuỗi còn tiếng Việt). Thoát mã 1 nếu có lỗi.
 */
import { resolve } from 'node:path';
import { compareShape, untranslated } from '../src/content/parity.ts';

const [refPath, trPath] = process.argv.slice(2);
if (!refPath || !trPath) {
  console.error('Cách dùng: bun scripts/i18n-parity.ts <tệp gốc> <tệp dịch>');
  process.exit(2);
}
const ref = (await import(resolve(refPath))) as Record<string, unknown>;
const tr = (await import(resolve(trPath))) as Record<string, unknown>;
const issues = [];
for (const name of Object.keys(ref)) {
  if (!(name in tr)) {
    issues.push({ path: name, problem: 'thiếu export' });
    continue;
  }
  issues.push(...compareShape(ref[name], tr[name], name));
  if (!/\/vi\//.test(trPath)) issues.push(...untranslated(tr[name], name));
}
for (const name of Object.keys(tr)) if (!(name in ref)) issues.push({ path: name, problem: 'export thừa' });
for (const i of issues) console.log(`${i.path}: ${i.problem}`);
console.log(issues.length ? `\n${issues.length} chỗ cần sửa.` : 'Khớp hoàn toàn.');
process.exit(issues.length ? 1 : 0);
