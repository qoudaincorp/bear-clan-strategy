import { useState } from 'react'
import logo from '../assets/logo-nuniye.png'

export default function Header(){
  const [open, setOpen] = useState(false)

  const NavLinks = ({onClick}) => (
    <>
      <a href="#showcase" onClick={onClick} className="hover:text-brand-600">What we do</a>
      <a href="#bio" onClick={onClick} className="hover:text-brand-600">About</a>
      <a href="#contact" onClick={onClick} className="hover:text-brand-600">Contact</a>
    </>
  )

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-black/5">
      <div className="container-fix flex items-center justify-between py-3">
        <a href="#" className="flex items-center gap-3">
          <img src={logo} alt="NUNIYE logo" className="h-9 w-9 rounded-lg" />
          <span className="font-display text-lg sm:text-xl font-semibold">NUNIYE</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-6 text-sm">
          <NavLinks />
        </nav>

        <div className="hidden sm:block">
          <a href="#contact" className="inline-flex items-center rounded-xl bg-brand-500 px-4 py-2 text-white text-sm font-medium hover:bg-brand-600">
            Get in touch
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="sm:hidden inline-flex items-center justify-center rounded-md px-3 py-2 border border-stone-300"
          aria-label="Open menu"
          onClick={() => setOpen(v => !v)}
        >
          ☰
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <div className="sm:hidden border-t border-black/5 bg-white">
          <div className="container-fix py-3 flex flex-col gap-3 text-sm">
            <NavLinks onClick={() => setOpen(false)} />
            <a href="#contact" onClick={() => setOpen(false)} className="inline-flex w-max items-center rounded-xl bg-brand-500 px-4 py-2 text-white font-medium hover:bg-brand-600">
              Get in touch
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
