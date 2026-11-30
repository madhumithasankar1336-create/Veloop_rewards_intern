import { useEffect } from 'react';
import { LevelDashboard } from './pages/LevelDashboard/LevelDashboard';

export default function App() {
  useEffect(() => {
    try {
      if (window.location.pathname === '/') {
        window.history.replaceState(null, '', '/Lvl-Dashboard');
      }
    } catch {
      // Ignore history API restrictions in sandboxed environments
    }
  }, []);

  return <LevelDashboard />;
}
