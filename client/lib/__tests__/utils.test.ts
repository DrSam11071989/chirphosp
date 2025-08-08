import { describe, it, expect } from 'vitest';

import { cn } from '../utils';

describe('Utils', () => {
  describe('cn function', () => {
    it('merges class names correctly', () => {
      const result = cn('base-class', 'additional-class');
      expect(result).toBe('base-class additional-class');
    });

    it('handles conditional classes', () => {
      const isActive = true;
      const result = cn('base-class', isActive && 'active-class');
      expect(result).toBe('base-class active-class');
    });

    it('filters out falsy values', () => {
      const result = cn('base-class', false, null, undefined, 'valid-class');
      expect(result).toBe('base-class valid-class');
    });

    it('handles empty input', () => {
      const result = cn();
      expect(result).toBe('');
    });

    it('handles arrays of classes', () => {
      const result = cn(['class1', 'class2'], 'class3');
      expect(result).toBe('class1 class2 class3');
    });

    it('handles object notation', () => {
      const result = cn({
        'class1': true,
        'class2': false,
        'class3': true,
      });
      expect(result).toBe('class1 class3');
    });

    it('combines all types of inputs', () => {
      const result = cn(
        'base',
        ['array1', 'array2'],
        { conditional: true, disabled: false },
        true && 'active',
        null,
        'final'
      );
      expect(result).toBe('base array1 array2 conditional active final');
    });
  });
});
