
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import useTheme from './useTheme';
export default function Navbar(){
  const {theme, toggle} = useTheme();
  return (
    <header className="w-full py-5 bg-panel fixed top-0 z-40">
      <div className="container mx-auto flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-accent1 to-accent2 rounded flex items-center justify-center">
            <span className="text-white font-bold">Z</span>
          </div>
          <span className="font-semibold">ZYXEN</span>
        </div>
        <nav className="hidden md:flex gap-6 text-sm items-center">
          <a href="#about" className="hover:underline">About</a>
          <a href="#work" className="hover:underline">Work</a>
          <a href="#contact" className="hover:underline">Contact Us</a>
          <ThemeToggle toggle={toggle} theme={theme} />
        </nav>
      </div>
    </header>
  )
}
