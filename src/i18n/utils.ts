export const LANGS = ['en', 'ne'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export const HREFLANG: Record<Lang, string> = { en: 'en', ne: 'ne-NP' };
export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', ne: 'ne_NP' };

export const isLang = (v: unknown): v is Lang => LANGS.includes(v as Lang);

/** Build a localized path. `path` is language-neutral, e.g. '/services/' */
export const lp = (lang: Lang, path = '/') => {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const withSlash = clean.endsWith('/') ? clean : `${clean}/`;
  return `/${lang}${withSlash === '//' ? '/' : withSlash}`;
};

/** Strip /en or /ne from a pathname → language-neutral path */
export const neutralPath = (pathname: string) => {
  const m = pathname.match(/^\/(en|ne)(\/.*)?$/);
  return m ? m[2] || '/' : pathname;
};

export const staticLangPaths = () => LANGS.map((lang) => ({ params: { lang } }));

/** Nepali digits for numbers shown in Nepali UI */
const NE_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
export const toNeDigits = (s: string | number) =>
  String(s).replace(/[0-9]/g, (d) => NE_DIGITS[Number(d)]);

export const fmtNumber = (n: number, lang: Lang) => {
  const s = new Intl.NumberFormat('en-IN').format(n);
  return lang === 'ne' ? toNeDigits(s) : s;
};

export const fmtNPR = (n: number, lang: Lang) =>
  lang === 'ne' ? `रु. ${fmtNumber(n, lang)}` : `NPR ${fmtNumber(n, lang)}`;
