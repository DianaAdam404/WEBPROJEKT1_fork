//A React useContext hook arra szolgál, hogy adatokat osszunk meg a komponensfában anélkül,
//hogy azokat minden egyes szinten külön-külön (props formájában) kellene továbbadni 
// (ezt hívják prop drilling-nek).

//1. Context létrehozása (createContext)
//2. Adat biztosítása (Provider)
//3. Adat kiolvasása (useContext)

import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('A useTheme hook csak ThemeProvider-en belül használható');
  }
  return context;
}