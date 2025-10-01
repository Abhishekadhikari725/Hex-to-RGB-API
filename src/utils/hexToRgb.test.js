const hexToRgb = require('./hexToRgb');

describe('hexToRgb Unit Tests', () => {
  
  describe('Valid hex colors', () => {
    test('converts 6-digit hex with # prefix', () => {
      expect(hexToRgb('#FF5733')).toEqual({ r: 255, g: 87, b: 51 });
    });

    test('converts 6-digit hex without # prefix', () => {
      expect(hexToRgb('FF5733')).toEqual({ r: 255, g: 87, b: 51 });
    });

    test('converts 3-digit hex shorthand with #', () => {
      expect(hexToRgb('#F53')).toEqual({ r: 255, g: 85, b: 51 });
    });

    test('converts 3-digit hex shorthand without #', () => {
      expect(hexToRgb('F53')).toEqual({ r: 255, g: 85, b: 51 });
    });

    test('converts black color', () => {
      expect(hexToRgb('#000000')).toEqual({ r: 0, g: 0, b: 0 });
    });

    test('converts white color', () => {
      expect(hexToRgb('#FFFFFF')).toEqual({ r: 255, g: 255, b: 255 });
    });

    test('handles lowercase hex values', () => {
      expect(hexToRgb('#ff5733')).toEqual({ r: 255, g: 87, b: 51 });
    });

    test('handles mixed case hex values', () => {
      expect(hexToRgb('#Ff5733')).toEqual({ r: 255, g: 87, b: 51 });
    });
  });

  describe('Invalid hex colors', () => {
    test('returns null for invalid characters', () => {
      expect(hexToRgb('#GG5733')).toBeNull();
    });

    test('returns null for wrong length (too short)', () => {
      expect(hexToRgb('#FF')).toBeNull();
    });

    test('returns null for wrong length (too long)', () => {
      expect(hexToRgb('#FF57334')).toBeNull();
    });

    test('returns null for empty string', () => {
      expect(hexToRgb('')).toBeNull();
    });

    test('returns null for special characters', () => {
      expect(hexToRgb('#FF@733')).toBeNull();
    });
  });

  describe('Edge cases', () => {
    test('converts hex with only #', () => {
      expect(hexToRgb('#')).toBeNull();
    });

    test('handles leading/trailing spaces in invalid format', () => {
      expect(hexToRgb(' FF5733 ')).toBeNull();
    });
  });
});