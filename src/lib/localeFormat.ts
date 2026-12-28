/** Idioma de la web → configuración regional con la que se escriben fechas e importes. */
const LOCALE_TAGS = { es: 'es-ES', en: 'en-US' } as const;

export type SupportedLocale = keyof typeof LOCALE_TAGS;

const DATE_STYLES = {
  /** 26 oct · Oct 26 */
  short: { day: 'numeric', month: 'short' },
  /** Lun, 26 oct · Mon, Oct 26 */
  weekdayShort: { weekday: 'short', day: 'numeric', month: 'short' },
  /** 26 de octubre · October 26 */
  dayMonth: { day: 'numeric', month: 'long' },
  /** Lunes, 26 de octubre · Monday, October 26 */
  full: { weekday: 'long', day: 'numeric', month: 'long' },
  /** Octubre de 2026 · October 2026 */
  monthYear: { month: 'long', year: 'numeric' },
} as const satisfies Record<string, Intl.DateTimeFormatOptions>;

export type DateStyle = keyof typeof DATE_STYLES;

// Las fechas son días sueltos (AAAA-MM-DD), que JavaScript lee en UTC. Se
// escriben también en UTC para que no cambien de día según la zona horaria.
const TIME_ZONE = 'UTC';

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function formatDate(locale: SupportedLocale, isoDay: string, style: DateStyle): string {
  const formatter = new Intl.DateTimeFormat(LOCALE_TAGS[locale], { ...DATE_STYLES[style], timeZone: TIME_ZONE });
  return capitalize(formatter.format(new Date(isoDay)));
}

/** Periodo como lo escribe la app, con el año solo al final: «1 jun - 30 jun 2027». */
export function formatDateRange(locale: SupportedLocale, startDay: string, endDay: string): string {
  const end = new Intl.DateTimeFormat(LOCALE_TAGS[locale], { ...DATE_STYLES.short, year: 'numeric', timeZone: TIME_ZONE });
  return `${formatDate(locale, startDay, 'short')} - ${end.format(new Date(endDay))}`;
}

/** Importe en euros: «3036,77 €» en español, «€3,036.77» en inglés. */
export function formatMoney(locale: SupportedLocale, amount: number, decimals = 2): string {
  return new Intl.NumberFormat(LOCALE_TAGS[locale], {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}
