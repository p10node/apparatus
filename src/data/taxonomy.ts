import type { Category, Domain, Fit, PortKind } from './types.ts';

/**
 * Thứ tự hiển thị của lĩnh vực, nhóm, loại cổng và lớp tương thích. Không có chữ:
 * tên hiển thị nằm ở src/i18n/messages/<locale>.ts (domains, categories, portKinds, fits),
 * kiểu Messages bắt buộc mỗi ngôn ngữ đặt tên cho đủ mọi giá trị.
 */

export const DOMAIN_ORDER: Domain[] = ['chemistry', 'physics', 'biology', 'general'];

export const CATEGORY_ORDER: Category[] = [
  'container',
  'volumetric',
  'separation',
  'joint',
  'gas',
  'heating',
  'support',
  'tool',
  'measurement',
  'electricity',
  'mechanics',
  'optics',
  'thermal',
  'biology',
  'equipment',
  'safety',
];

export const PORT_KIND_ORDER: PortKind[] = [
  'joint-cone',
  'joint-socket',
  'hose-barb',
  'tube-end',
  'tubing',
  'neck',
  'stopper',
  'bore',
  'stem',
  'mouth',
  'outlet',
  'probe',
  'rod',
  'boss',
  'jaw',
  'grip',
  'base',
  'surface',
  'heat-source',
  'heat-target',
  'terminal',
  'lead',
  'rail',
  'rider',
  'hook',
  'eye',
  'stage',
  'slide',
];

export const FIT_ORDER: Fit[] = ['coolant', 'gas', 'fuel', 'pipette', 'neck', 'tube', 'test-tube', 'crucible', 'flat', 'round', 'ring', 'track'];

export const isDomain = (v: unknown): v is Domain => typeof v === 'string' && (DOMAIN_ORDER as string[]).includes(v);
export const isCategory = (v: unknown): v is Category => typeof v === 'string' && (CATEGORY_ORDER as string[]).includes(v);
export const isPortKind = (v: unknown): v is PortKind => typeof v === 'string' && (PORT_KIND_ORDER as string[]).includes(v);
