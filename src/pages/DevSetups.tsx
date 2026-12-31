import { use } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SETUPS } from '../data/setups/index.ts';
import { FAMILIES } from '../data/families.ts';
import { NAMES, loadProse } from '../content/index.ts';
import { familyView, setupView } from '../content/views.ts';
import { DiagramView } from '../components/DiagramView.tsx';
import { validateDiagram } from '../engine/validate.ts';
import { DEFAULT_LOCALE, isLocale } from '../i18n/locales.ts';

/**
 * Trang kiểm tra sơ đồ: /dev/setups  hoặc  /dev/setups?ids=a,b  hoặc  ?fam=1 (sơ đồ minh họa kiểu nối),
 * ?lang=vi để xem ghi chú bằng ngôn ngữ khác (khung hình mỗi ngôn ngữ một khác vì độ dài ghi chú).
 */
export function DevSetups() {
  const [q] = useSearchParams();
  const only = q.get('ids')?.split(',');
  const fam = q.get('fam');
  const cols = Number(q.get('cols') ?? 2);
  const lang = q.get('lang');
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  const prose = use(loadProse(locale));
  const names = NAMES[locale];
  const items = fam
    ? FAMILIES.map((f) => ({ id: f.id, name: names.families[f.id], diagram: familyView(f, prose).demo }))
    : SETUPS.filter((s) => !only || only.includes(s.id)).map((s) => ({ id: s.id, name: names.setups[s.id], diagram: setupView(s, prose).diagram }));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12, padding: 12 }}>
      {items.map((s) => {
        const errors = validateDiagram(s.diagram);
        return (
          <div key={s.id} className="dev-cell">
            <DiagramView diagram={s.diagram} className="dev-diagram" />
            <b>
              {s.id} — {s.name}
            </b>
            {errors.map((e) => (
              <i key={e} style={{ color: 'var(--warn)' }}>
                {e}
              </i>
            ))}
          </div>
        );
      })}
    </div>
  );
}
