export type Maybe<T> = T | null | undefined;

export type Nullable<T> = T | null;

export type Dictionary<T> = Record<string, T>;

export type ID = string;

export type ISODate = string;

export type Milliseconds = number;

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

export type SortDirection = 'asc' | 'desc';

export interface SortSpec<TField extends string = string> {
  field: TField;
  direction: SortDirection;
}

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
   
  field?: string;
}

export type ApiResponse<T> = Result<T, ApiError>;
