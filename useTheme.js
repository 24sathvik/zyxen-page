
import { useEffect, useState } from 'react';

export default function useTheme() {
  const [theme, setTheme] = useState('dark');
  useEffect(() => {
    const saved = typeof window !== 'undefined' && localStorage.getItem('zyxen-theme');
    if (saved) setTheme(saved);
  }, []);
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
      localStorage.setItem('zyxen-theme', theme);
    }
  }, [theme]);

  const toggle = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));
  return { theme, toggle, setTheme };
}
