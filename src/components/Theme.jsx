import { useEffect, useState } from "react";
import { initLocalStorage, saveToStorage } from "../utils/localStorageUtils";

function Theme() {
  const [selectedTheme, setSelectedTheme] = useState(() =>
    initLocalStorage("theme", "dark"),
  );

  const handleThemeChange = (event) => {
    setSelectedTheme(event.target.value);
  };

  useEffect(() => {
    document.documentElement.className = selectedTheme;
    saveToStorage("theme", selectedTheme);
  }, [selectedTheme]);

  return (
    <select
      value={selectedTheme}
      onChange={handleThemeChange}
      className="btn-primary"
    >
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
}

export default Theme;
