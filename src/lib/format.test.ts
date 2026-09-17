import { describe, it, expect } from 'vitest';
import { formatPrice, relativeDays, pad2, formatDate } from '@/lib/format';

describe('formatPrice', () => {
  it('formatea céntimos a soles', () => {
    expect(formatPrice(7800)).toMatch(/78[.,]00/);
  });

  it('maneja 0', () => {
    expect(formatPrice(0)).toMatch(/0[.,]00/);
  });

  it('maneja precios con decimales exactos', () => {
    expect(formatPrice(12000)).toMatch(/120[.,]00/);
  });
});

describe('relativeDays', () => {
  it('devuelve 0 para hoy', () => {
    expect(relativeDays(new Date())).toBe(0);
  });

  it('devuelve 1 para ayer', () => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    expect(relativeDays(d)).toBe(1);
  });

  it('devuelve 0 para fechas futuras (clamp)', () => {
    const d = new Date();
    d.setDate(d.getDate() + 5);
    expect(relativeDays(d)).toBe(0);
  });
});

describe('pad2', () => {
  it('agrega cero a la izquierda', () => {
    expect(pad2(7)).toBe('07');
  });

  it('no modifica números de dos dígitos', () => {
    expect(pad2(42)).toBe('42');
  });
});

describe('formatDate', () => {
  it('no lanza con fecha ISO', () => {
    expect(() => formatDate('2026-09-01')).not.toThrow();
  });
});
