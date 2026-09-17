const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRequired(value: string): boolean {
  return value.trim().length > 0;
}

export function validateEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export function validatePhonePE(value: string): boolean {
  // Acepta 9 dígitos opcionalmente precedidos por +51.
  const cleaned = value.replace(/[\s-]/g, '');
  return /^(\+?51)?9\d{8}$/.test(cleaned);
}

export function validateMinLength(value: string, min: number): boolean {
  return value.trim().length >= min;
}

export function validatePostalCodePE(value: string): boolean {
  // Perú no tiene código postal universal, pero aceptamos 5 dígitos.
  return /^\d{5}$/.test(value.trim());
}

/**
 * Resultado de una validación de formulario completo.
 * `errors` mapea field → mensaje.
 */
export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

/**
 * Valida un objeto de campos contra un conjunto de reglas.
 * Cada regla: función que devuelve string de error o null.
 */
export function validateFields(
  fields: Record<string, string>,
  rules: Record<string, (value: string, all: Record<string, string>) => string | null>,
): ValidationResult {
  const errors: Record<string, string> = {};

  for (const [field, rule] of Object.entries(rules)) {
    const value = fields[field] ?? '';
    const error = rule(value, fields);
    if (error) errors[field] = error;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}