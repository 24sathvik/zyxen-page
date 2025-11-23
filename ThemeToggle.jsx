
export default function ThemeToggle({toggle, theme}) {
  return (
    <button onClick={toggle} aria-label="Toggle theme" className="px-3 py-1 rounded bg-white/6">
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  )
}
