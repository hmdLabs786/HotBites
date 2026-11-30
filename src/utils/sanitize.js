/**
 * Hot Bites - Frontend Security & Input Sanitization Utilities
 * Protects against XSS, script injection, HTML injection, and storage corruption.
 */

/**
 * Strips HTML tags, script vectors, and malicious attributes from string inputs.
 * Enforces maximum character length.
 */
export const sanitizeText = (input, maxLength = 200) => {
  if (typeof input !== 'string') return '';

  return input
    // Remove control characters (except common whitespace)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    // Strip script tags and content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    // Strip all HTML tags
    .replace(/<[^>]+>/g, '')
    // Strip javascript: and vbscript: URIs
    .replace(/(?:javascript|vbscript|data):/gi, '')
    // Strip inline event handlers (e.g. onerror=, onload=, onclick=)
    .replace(/on\w+\s*=/gi, '')
    // Trim whitespace
    .trim()
    // Enforce max length
    .slice(0, maxLength);
};

/**
 * Sanitizes customer full names: keeps only letters, spaces, hyphens, and apostrophes.
 */
export const sanitizeName = (name, maxLength = 50) => {
  if (typeof name !== 'string') return '';
  const text = sanitizeText(name, maxLength);
  // Remove numbers and disallowed special characters
  return text.replace(/[^a-zA-Z\s'-]/g, '').trim().slice(0, maxLength);
};

/**
 * Sanitizes phone numbers: keeps digits, leading +, hyphens, and spaces.
 */
export const sanitizePhone = (phone, maxLength = 20) => {
  if (typeof phone !== 'string') return '';
  return phone.replace(/[^\d+\s-]/g, '').trim().slice(0, maxLength);
};

/**
 * Sanitizes delivery addresses: strips HTML/scripts and truncates.
 */
export const sanitizeAddress = (address, maxLength = 250) => {
  return sanitizeText(address, maxLength);
};

/**
 * Sanitizes kitchen and rider instructions.
 */
export const sanitizeInstructions = (instructions, maxLength = 150) => {
  return sanitizeText(instructions, maxLength);
};

/**
 * Sanitizes promo code inputs: alphanumeric uppercase only.
 */
export const sanitizePromoCode = (code, maxLength = 20) => {
  if (typeof code !== 'string') return '';
  return code.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, maxLength);
};

/**
 * Safe JSON parser with fallback and schema validation.
 */
export const safeJsonParse = (jsonString, fallback = null, validator = null) => {
  if (!jsonString || typeof jsonString !== 'string') return fallback;
  try {
    const parsed = JSON.parse(jsonString);
    if (validator && typeof validator === 'function') {
      return validator(parsed) ? parsed : fallback;
    }
    return parsed;
  } catch (err) {
    console.warn('Hot Bites SafeStorage: Corrupted JSON detected, utilizing fallback.', err);
    return fallback;
  }
};

/**
 * Safe localStorage reader.
 */
export const safeGetStorage = (key, fallback = null, validator = null) => {
  try {
    const item = localStorage.getItem(key);
    return safeJsonParse(item, fallback, validator);
  } catch (err) {
    console.warn(`Hot Bites SafeStorage: Failed to read "${key}" from localStorage.`, err);
    return fallback;
  }
};

/**
 * Safe localStorage writer.
 */
export const safeSetStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`Hot Bites SafeStorage: Failed to write "${key}" to localStorage.`, err);
    return false;
  }
};

/**
 * Safe sessionStorage reader.
 */
export const safeGetSession = (key, fallback = null, validator = null) => {
  try {
    const item = sessionStorage.getItem(key);
    return safeJsonParse(item, fallback, validator);
  } catch (err) {
    console.warn(`Hot Bites SafeStorage: Failed to read "${key}" from sessionStorage.`, err);
    return fallback;
  }
};

/**
 * Safe sessionStorage writer.
 */
export const safeSetSession = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`Hot Bites SafeStorage: Failed to write "${key}" to sessionStorage.`, err);
    return false;
  }
};
