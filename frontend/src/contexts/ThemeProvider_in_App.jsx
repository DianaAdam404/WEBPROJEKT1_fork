// ThemeProvider használata az App komponensben, 
// hogy a teljes alkalmazásban elérhető legyen a téma kontextus.
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Toolbar from './components/Toolbar';

function AppContent() {
  const { theme } = useTheme();

  const appStyle = {
    minHeight: '100vh',
    padding: '24px',
    backgroundColor: theme === 'light' ? '#f9fafb' : '#111827',
    color: theme === 'light' ? '#111827' : '#f9fafb',
    transition: 'background-color 0.2s ease, color 0.2s ease',
  };

  return (
    <div style={appStyle}>
      <header>
        <h1>Főalkalmazás</h1>
        <Toolbar />
      </header>
      <main>
        <p>Aktuális mód: {theme === 'light' ? 'Világos' : 'Sötét'}</p>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}