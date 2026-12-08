export type LegalInline =
  | { type: 'text'; value: string }
  | { type: 'strong'; children: LegalInline[] }
  | { type: 'em'; children: LegalInline[] }
  | { type: 'code'; value: string }
  | { type: 'link'; href: string; children: LegalInline[] };

export type LegalBlock =
  | { type: 'paragraph'; children: LegalInline[] }
  | { type: 'subheading'; children: LegalInline[] }
  | { type: 'list'; items: LegalInline[][] }
  | { type: 'table'; header: LegalInline[][]; rows: LegalInline[][][] };

export interface LegalSection {
  /** Ancla estable, p. ej. `seccion-3`. */
  id: string;
  /** Número inicial del encabezado («3» en «3. Uso permitido»), si lo hay. */
  number: string | null;
  title: string;
  blocks: LegalBlock[];
}

export interface LegalDocumentModel {
  title: string | null;
  /** Texto tras «Última actualización:» (dd/mm/aaaa), si existe. */
  updated: string | null;
  /** Bloques antes del primer `##`. */
  intro: LegalBlock[];
  sections: LegalSection[];
}

export declare function isSafeHref(href: string): boolean;
export declare function parseInline(source: string): LegalInline[];
export declare function parseUpdatedDate(value: string | null | undefined): string | null;
export declare function parseLegalMarkdown(source: string): LegalDocumentModel;
