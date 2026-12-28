import { useState } from 'react'
import { CloseIcon, MenuIcon } from './Icons.jsx'

const links = [
  { label: 'Our work', href: '#work' },
  { label: 'The studio', href: '#studio' },
  { label: 'Services', href: '#services' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="relative z-20 border-b border-[#24231f]/10 bg-[#f7f5f0]">
      <div className="page-gutter flex h-[82px] items-center justify-between">
        <a href="#home" aria-label="Forma Studio home" className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full border border-[#74765b]/50 text-[#74765b]">
            <svg viewBox="0 0 24 24" className="size-[21px]" fill="none" aria-hidden="true">
              <path d="M4.5 19.5V4.5h15v15h-15Z M4.5 12h15M12 4.5v15" stroke="currentColor" strokeWidth="1.15" />
              <path d="m4.5 12 7.5-7.5 7.5 7.5-7.5 7.5L4.5 12Z" stroke="currentColor" strokeWidth="1.15" />
            </svg>
          </span>
          <span className="leading-none">
            <span className="font-editorial block text-[25px] tracking-[0.03em]">forma</span>
            <span className="mt-1 block text-[8px] uppercase tracking-[0.25em] text-[#74765b]">interior studio</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-[12px] tracking-[0.04em] text-[#55544c] transition-colors hover:text-[#8c7359]">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="group flex items-center gap-2 border-b border-[#74765b] pb-1 text-[12px] tracking-[0.04em]">
            Start a project <span className="transition-transform group-hover:translate-x-1">↗</span>
          </a>
        </nav>

        <button
          type="button"
          className="grid size-10 place-items-center md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full flex flex-col gap-5 border-t border-[#24231f]/10 bg-[#f7f5f0] px-6 py-7 shadow-lg md:hidden">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu} className="font-editorial text-2xl">
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={closeMenu} className="mt-1 text-sm text-[#74765b]">Start a project ↗</a>
        </nav>
      )}
    </header>
  )
}
