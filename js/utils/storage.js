export const getItem = (key, fallback = null) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
};

export const setItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    return false;
  }
  return true;
};

export const removeItem = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    return false;
  }
  return true;
};
