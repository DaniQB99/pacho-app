/** Sustituye `{nombre}` en un texto traducido: fillTemplate('Paso {n}', { n: 2 }). */
export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
