import { useTheme } from '../contexts/ThemeContext';

export default function Home() {
  const { theme, toggleTheme } = useTheme();

  const containerStyle = {
    backgroundColor: theme === 'light' ? '#f9fafb' : '#111827',
    color: theme === 'light' ? '#111827' : '#f9fafb',
    height: '50vh',
    transition: 'background-color 0.2s ease, color 0.2s ease',
  };

  return (
    <div style={containerStyle}>
      <h1>Üdvözöljük a honlapon!</h1>
      <p>Ez az otthonlap.</p>
      <div >
        A témastátusz: {theme === 'light' ? 'Világos' : 'Sötét'}
      </div>
      <button onClick={toggleTheme}>
        Váltás {theme === 'light' ? 'sötét' : 'világos'} módra
      </button>
    </div>
  );


}