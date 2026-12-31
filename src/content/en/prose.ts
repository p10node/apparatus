import type { ApparatusId } from '../../data/apparatus/index.ts';
import type { ApparatusText, Prose } from '../types.ts';
import { containers } from './apparatus/containers.ts';
import { separation } from './apparatus/separation.ts';
import { general } from './apparatus/general.ts';
import { physics } from './apparatus/physics.ts';
import { setups } from './setups.ts';
import { families } from './families.ts';
import { safety } from './safety.ts';

/**
 * Toàn bộ phần văn bản nạp theo ngôn ngữ. Tệp này là điểm vào của một chunk riêng (import động ở src/content/index.ts).
 * Bốn tệp dụng cụ gộp lại phải đủ mọi id: tests/unit/i18n.test.ts kiểm tra điều đó.
 */
export const prose: Prose = {
  apparatus: { ...containers, ...separation, ...general, ...physics } as Record<ApparatusId, ApparatusText>,
  setups,
  families,
  safety,
};
