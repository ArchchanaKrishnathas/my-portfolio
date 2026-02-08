import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <button
      className="fixed right-4 top-1/4 -translate-y-1/2 bg-gray-200 dark:bg-gray-700 text-black dark:text-white p-2 rounded-full shadow-md z-50 hover:scale-110 transition"
      onClick={() => setIsDark(!isDark)}
      title="Toggle Theme"
    >
      {isDark ? <Sun size={28} /> : <Moon size={28} />}
    </button>
  );
};

export default ThemeToggle;
