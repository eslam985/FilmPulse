const initLocalStorage = (keyName, initVal = null) => {
  try {
    return JSON.parse(localStorage.getItem(keyName)) || initVal;
  } catch {
    return initVal;
  }
};

const saveToStorage = (key, value) => {
  try {
    return localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
};

export { initLocalStorage, saveToStorage };
