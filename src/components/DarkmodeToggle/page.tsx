import { useTheme } from '../../context/ThemeContext';

export default function DarkModeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        backgroundColor: isDark ? '#374151' : '#e5e7eb',
        color: isDark ? '#fbbf24' : '#1f2937',
        padding: '6px 14px',
        borderRadius: '6px',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        border: 'none'
      }}
    >
      {isDark ? '☀️ Light' : '🌙 Dark'}
    </button>
  );
}