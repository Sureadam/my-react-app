import React, { useState, useEffect } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return
    const handleScroll = () => setMenuOpen(false)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [menuOpen])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-slate-950/70 px-4 py-3 shadow-[0_0_40px_rgba(16,185,129,0.12)] backdrop-blur-xl">
        <button
          type="button"
          onClick={() => scrollToSection('intro')}
          className="flex items-center gap-2 text-sm font-semibold tracking-[0.32em] text-slate-100"
        >
          <span>ADAM JAMIU</span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.9)]" />
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          <ul className="flex gap-6 text-sm font-medium text-slate-300">
            <li tabIndex="0" onClick={() => scrollToSection('intro')} className="nav-link cursor-pointer">INTRO</li>
            <li tabIndex="0" onClick={() => scrollToSection('about')} className="nav-link cursor-pointer">ABOUT</li>
            <li tabIndex="0" onClick={() => scrollToSection('experience')} className="nav-link cursor-pointer">EXPERIENCE</li>
            <li tabIndex="0" onClick={() => scrollToSection('works')} className="nav-link cursor-pointer">WORKS</li>
          </ul>
          <button
            type="button"
            className="rounded-full bg-[#10B981] px-4 py-2 text-sm font-bold text-[#050505] transition-transform duration-300 hover:scale-[1.03]"
            onClick={() => scrollToSection('message')}
          >
            SAY HELLO
          </button>
        </nav>

        <button
          className="rounded-full border border-white/10 p-2 text-slate-100 md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {menuOpen && (
        <div className="mx-auto mt-3 max-w-7xl rounded-2xl border border-emerald-400/20 bg-slate-950/90 p-4 shadow-xl backdrop-blur md:hidden">
          <ul className="flex flex-col gap-4 text-sm font-medium text-slate-200">
            <li tabIndex="0" onClick={() => { closeMenu(); scrollToSection('intro'); }} className="nav-link cursor-pointer">INTRO</li>
            <li tabIndex="0" onClick={() => { closeMenu(); scrollToSection('about'); }} className="nav-link cursor-pointer">ABOUT</li>
            <li tabIndex="0" onClick={() => { closeMenu(); scrollToSection('experience'); }} className="nav-link cursor-pointer">EXPERIENCE</li>
            <li tabIndex="0" onClick={() => { closeMenu(); scrollToSection('works'); }} className="nav-link cursor-pointer">WORKS</li>
          </ul>
          <button
            type="button"
            onClick={() => { closeMenu(); scrollToSection('message'); }}
            className="mt-4 w-full rounded-full bg-[#10B981] px-4 py-2 text-sm font-bold text-[#050505]"
          >
            SAY HELLO
          </button>
        </div>
      )}
    </header>
  )
}

export default Navbar