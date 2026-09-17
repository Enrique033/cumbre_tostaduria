/**
 * Tipos compartidos que no pertenecen a un dominio concreto
 * (product, cart, checkout, ui).
 *
 * Se mantienen deliberadamente genéricos: sirven tanto hoy
 * (datos locales) como en una eventual sustitución por API.
 */

/* ─────────────────────────────────────────────
   Utilidades de nulabilidad
   ───────────────────────────────────────────── */

/** Puede ser `null` o `undefined` explícitamente. */
export type Maybe<T> = T | null | undefined;

/** Puede ser `null`. Más estricto que `Maybe`. */
export type Nullable<T> = T | null;

/** Diccionario con claves de string y valores de tipo T. */
export type Dictionary<T> = Record<string, T>;

/* ─────────────────────────────────────────────
   Tipos semánticos
   ───────────────────────────────────────────── */

/** Identificador de recurso. No es un UUID real, es intencional. */
export type ID = string;

/** Fecha en formato ISO 8601 (`YYYY-MM-DD` o datetime completo). */
export type ISODate = string;

/** Duración en milisegundos. */
export type Milliseconds = number;

/* ─────────────────────────────────────────────
   Estado asíncrono
   ───────────────────────────────────────────── */

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

/**
 * Discriminated union para operaciones que pueden fallar.
 * Se usa hoy en validaciones; en el futuro, en llamadas a API.
 */
export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

/* ─────────────────────────────────────────────
   Ordenamiento genérico
   ───────────────────────────────────────────── */

export type SortDirection = 'asc' | 'desc';

export interface SortSpec<TField extends string = string> {
  field: TField;
  direction: SortDirection;
}

/* ─────────────────────────────────────────────
   Respuesta de API (preparada para futuro)
   ───────────────────────────────────────────── */

/**
 * Forma estándar de respuesta de una API paginada.
 * No se usa todavía, pero si mañana se sustituye `data/` por
 * un backend o CMS, la interfaz del cliente puede tiparse con esto
 * sin reescribir componentes.
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface ApiError {
  code: string;
  message: string;
  /** Campo opcional del formulario al que pertenece el error. */
  field?: string;
}

export type ApiResponse<T> = Result<T, ApiError>;