/**
 * Types of the per-language text sets (src/content/<locale>/).
 *
 * Structure (ids, ports, diagrams) lives in src/data and holds no text. Every displayed word lives here,
 * one folder per language, all of the same shape. Adding a language = adding a folder and registering it
 * in src/i18n/locales.ts; tests/unit/i18n.test.ts checks that the new folder is complete and matches the reference.
 *
 * Two parts:
 *   - names.ts (loaded up front, every language): apparatus names, aliases, port labels, setup names, connection type names.
 *     Small, and needed for cross-language search (typing "condenser" while reading Vietnamese still finds it).
 *   - the rest (loaded on demand, only the language in use): descriptions, how to use, cautions, setups, safety.
 */
import type { ApparatusId } from '../data/apparatus/index.ts';
import type { FamilyId } from '../data/types.ts';

export interface ApparatusText {
  /** 1–2 sentences: what it is and what it is for. */
  summary: string;
  /** Common uses. */
  uses: string[];
  /** The steps for using it properly. */
  howTo: string[];
  /** Variants, types, sizes. */
  variants?: { name: string; note: string }[];
  /** Other ways to use it, and substitutes when it is not available. */
  alternatives?: string[];
  /** Safety cautions and common mistakes. */
  cautions: string[];
  tips?: string[];
  /** Typical specifications. */
  specs?: { label: string; value: string }[];
  /** What it is often used with, and why. `id` is structure: the same in every language. */
  pairsWith?: { id: string; why: string }[];
}

/** One file of a group of apparatus (containers, separation…). Together they must cover every id. */
export type ApparatusTexts = Partial<Record<ApparatusId, ApparatusText>>;

export interface NameEntry {
  name: string;
  /** Aliases, for search. */
  aliases?: string[];
  /** Port labels, by port id in the registry. */
  ports: Record<string, string>;
}

export interface Names {
  apparatus: Record<ApparatusId, NameEntry>;
  setups: Record<string, string>;
  families: Record<FamilyId, string>;
}

/** The text placed on a diagram: the role of each part, the notes (in diagram order), the link notes (by index). */
export interface DiagramText {
  roles?: Record<string, string>;
  notes?: string[];
  links?: Record<string, string>;
}

export interface SetupText extends DiagramText {
  purpose: string;
  principle: string;
  assembly: string[];
  procedure: string[];
  variations?: { name: string; note: string }[];
  cautions: string[];
  mistakes?: string[];
}

export interface FamilyText extends DiagramText {
  summary: string;
  howTo: string[];
  dos: string[];
  donts: string[];
  sizes?: { label: string; value: string }[];
}

export type HazardId = 'glass' | 'heat' | 'chemicals' | 'gas' | 'electricity' | 'light' | 'biology';

export interface SafetyText {
  intro: string;
  /** Reminder that this is reference material. */
  disclaimer: string;
  /** Emergency number, for the region this language edition addresses. */
  emergency: string;
  before: string[];
  after: string[];
  hazards: Record<HazardId, { title: string; rules: string[] }>;
  incidents: { title: string; doNow: string[]; never: string[] }[];
}

/** The prose loaded per language. */
export interface Prose {
  apparatus: Record<ApparatusId, ApparatusText>;
  setups: Record<string, SetupText>;
  families: Record<FamilyId, FamilyText>;
  safety: SafetyText;
}
