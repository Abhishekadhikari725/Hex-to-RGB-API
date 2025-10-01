/**
 * Converts a hex color code to RGB values
 * @param {string} hex - Hex color code (with or without #)
 * @returns {object|null} Object with r, g, b properties or null if invalid
 */
function hexToRgb(hex) {
   
    hex = hex.replace(/^#/, '');
    
    if (!/^[0-9A-Fa-f]{3}$|^[0-9A-Fa-f]{6}$/.test(hex)) {
      return null;
    }
    
    if (hex.length === 3) {
      hex = hex.split('').map(char => char + char).join('');
    }
    
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    
    return { r, g, b };
  }
  
  module.exports = hexToRgb;