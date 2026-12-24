import { IonIcon } from '@ionic/react';
import { moonOutline, sunnyOutline } from 'ionicons/icons';
import { useEffect, useState } from 'react';
import './ThemeToggle.css';

type Theme = 'light' | 'dark';

const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('spotme-theme');
    return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
  });

  useEffect(() => {
    document.body.classList.toggle('light-mode', theme === 'light');
    localStorage.setItem('spotme-theme', theme);
  }, [theme]);

  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={`Switch to ${nextTheme === 'light' ? 'day' : 'night'} mode`}
      title={`Switch to ${nextTheme === 'light' ? 'day' : 'night'} mode`}
    >
      <span className={theme === 'light' ? 'active' : ''}><IonIcon icon={sunnyOutline} /></span>
      <span className={theme === 'dark' ? 'active' : ''}><IonIcon icon={moonOutline} /></span>
    </button>
  );
};

export default ThemeToggle;
