import { useState } from 'react'
import { Menu } from 'lucide-react'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-gray-200">
      <nav className="section flex items-center justify-between h-14">
        <a href="#home" className="font-extrabold text-xl tracking-tight">
          <span className="text-sky-600">Thanush</span>
        </a>

        <button className="md:hidden p-2" aria-label="Menu" onClick={() => setOpen(v => !v)}>
          <Menu className="h-6 w-6" />
        </button>

        <ul className="hidden md:flex items-center gap-4 lg:gap-6 text-sm">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-sky-600 transition-colors">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a 
              href="/resume.pdf" 
              download
              className="inline-flex items-center rounded-xl bg-sky-600 text-white px-3 py-1.5 text-sm hover:bg-sky-700 transition-colors"
            >
              Download Resume
            </a>
          </li>
        </ul>
      </nav>

      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <ul className="section py-3 space-y-2">
            {links.map(l => (
              <li key={l.href}>
                <a onClick={() => setOpen(false)} href={l.href} className="block py-2 hover:text-sky-600">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a 
                href="/resume.pdf" 
                download
                className="inline-flex items-center rounded-xl bg-sky-600 text-white px-3 py-2 text-sm"
              >
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
