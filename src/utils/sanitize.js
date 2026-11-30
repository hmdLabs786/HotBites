
export const sanitizeText = (input, maxLength = 200) => {
  if (typeof input !== 'string') return '';

  return input
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/(?:javascript|vbscript|data):/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim()
    .slice(0, maxLength);
};

export const sanitizeName = (name, maxLength = 50) => {
  if (typeof name !== 'string') return '';
  const text = sanitizeText(name, maxLength);
  return text.replace(/[^a-zA-Z\s'-]/g, '').trim().slice(0, maxLength);
};

export const sanitizePhone = (phone, maxLength = 20) => {
  if (typeof phone !== 'string') return '';
  return phone.replace(/[^\d+\s-]/g, '').trim().slice(0, maxLength);
};

export const sanitizeAddress = (address, maxLength = 250) => {
  return sanitizeText(address, maxLength);
};

export const sanitizeInstructions = (instructions, maxLength = 150) => {
  return sanitizeText(instructions, maxLength);
};

export const sanitizePromoCode = (code, maxLength = 20) => {
  if (typeof code !== 'string') return '';
  return code.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, maxLength);
};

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

export const safeGetStorage = (key, fallback = null, validator = null) => {
  try {
    const item = localStorage.getItem(key);
    return safeJsonParse(item, fallback, validator);
  } catch (err) {
    console.warn(`Hot Bites SafeStorage: Failed to read "${key}" from localStorage.`, err);
    return fallback;
  }
};

export const safeSetStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`Hot Bites SafeStorage: Failed to write "${key}" to localStorage.`, err);
    return false;
  }
};

export const safeGetSession = (key, fallback = null, validator = null) => {
  try {
    const item = sessionStorage.getItem(key);
    return safeJsonParse(item, fallback, validator);
  } catch (err) {
    console.warn(`Hot Bites SafeStorage: Failed to read "${key}" from sessionStorage.`, err);
    return fallback;
  }
};

export const safeSetSession = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`Hot Bites SafeStorage: Failed to write "${key}" to sessionStorage.`, err);
    return false;
  }
};
