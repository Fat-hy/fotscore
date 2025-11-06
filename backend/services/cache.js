// cache.js
const cacheStore = new Map();

/**
 * Sets a value in the cache with optional TTL.
 * @param {string} key
 * @param {any} value
 * @param {number} ttl - Time to live in seconds
 */
export const setCache = (key, value, ttl = 300) => {
  // If a previous timeout exists, clear it
  if (cacheStore.has(key) && cacheStore.get(key).timeout) {
    clearTimeout(cacheStore.get(key).timeout);
  }

  // Store value with TTL
  const timeout = setTimeout(() => {
    cacheStore.delete(key);
    console.log(`[CACHE EXPIRE] Key expired: ${key}`);
  }, ttl * 1000);

  cacheStore.set(key, { value, timeout });
  console.log(`[CACHE STORE] Key stored: ${key} (TTL: ${ttl}s)`);
};

/**
 * Gets a value from the cache.
 * @param {string} key
 * @returns {any|null}
 */
export const getCache = (key) => {
  const cached = cacheStore.get(key);
  if (cached) {
    console.log(`[CACHE HIT] Key found: ${key}`);
    return cached.value;
  } else {
    console.log(`[CACHE MISS] Key not found: ${key}`);
    return null;
  }
};

/**
 * Deletes a value from the cache manually
 * @param {string} key
 */
export const delCache = (key) => {
  const cached = cacheStore.get(key);
  if (cached && cached.timeout) clearTimeout(cached.timeout);
  cacheStore.delete(key);
  console.log(`[CACHE DELETE] Key deleted: ${key}`);
};

/**
 * Clears the entire cache
 */
export const clearCache = () => {
  for (const [key, cached] of cacheStore.entries()) {
    if (cached.timeout) clearTimeout(cached.timeout);
    cacheStore.delete(key);
  }
  console.log(`[CACHE CLEAR] All keys cleared`);
};
