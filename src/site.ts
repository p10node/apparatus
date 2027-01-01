/**
 * Facts about the site that do not depend on where it runs: declared once, shared by the interface, the build scripts and the tests.
 * A plain module (no React, no DOM). The address of the deployment (SITE_URL) and the ports live in .env.
 */

export const SITE_NAME = 'Apparatus';

/** The open-source repository: the code, the drawings and the text of every language. Linked in the footer of every page. */
export const REPOSITORY_URL = 'https://github.com/p10node/apparatus';

/** Who publishes the site and holds the copyright (LICENSE, LICENSE-CONTENT.md). */
export const PUBLISHER = { name: 'p10node', url: 'https://p10node.org' } as const;

/** The licence of the text (LICENSE-CONTENT.md); the code and the drawings are under the MIT licence (LICENSE). */
export const TEXT_LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/';

/** Where readers send suggestions and corrections. Shown in the footer of every page. */
export const CONTACT_EMAIL = 'oss@p10node.org';

/**
 * The sharing image of each kind (public/, written by scripts/brand.ts): 1200 × 630, the size every social network takes.
 * One per language, because the image carries the tagline.
 */
export const SHARE_IMAGE = { width: 1200, height: 630, file: (locale: string) => (locale === 'en' ? 'og.png' : `og-${locale}.png`) } as const;
