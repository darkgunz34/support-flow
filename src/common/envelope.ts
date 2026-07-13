/**
 * Enveloppe standard des réponses de l'API (docs/conventions-api.md, §1).
 *
 * Toute réponse de succès passe par ici : `{ data, meta }`. `meta` est un objet
 * vide `{}` s'il n'y a rien à dire (pagination, totaux), jamais absent.
 */
export interface Envelope<T> {
  data: T;
  meta: Record<string, unknown>;
}

export function envelope<T>(data: T, meta: Record<string, unknown> = {}): Envelope<T> {
  return { data, meta };
}

/** Métadonnées de pagination (docs/conventions-api.md, §2). */
export interface PageMeta {
  page: number;
  size: number;
  total: number;
}
