import { useState, useEffect } from "react"
import { Menu, X, ShoppingCart } from "lucide-react"
import { navLinks } from "../data/siteData"
import Logo from "./Logo"

export default function Navbar({ cartCount }) {
  const [open, setOpen]       = useState(false)
  const [active, setActive]   = useState("#home")
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      const sections = navLinks
        .map((l) => ({ href: l.href, el: document.querySelector(l.href) }))
        .filter((s) => s.el)
      let current = "#home"
      for (const { href, el } of sections) {
        if (el.getBoundingClientRect().top <= 100) current = href
      }
      setActive(current)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setActive(href)
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className="sticky top-0 z-50 bg-white"
      style={{ boxShadow: scrolled ? "0 2px 12px rgba(0,0,0,0.10)" : "0 1px 4px rgba(0,0,0,0.06)" }}
    >
      {/* ── Desktop ── */}
      <div className="container-site hidden lg:flex items-center justify-between" style={{height:"72px"}}>

        {/* Logo */}
        <a href="#home" onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-2.5 shrink-0" aria-label="Inquib Restaurant home">
          <Logo size={46} />
          <div className="leading-none">
            <div className="text-[26px] text-[#151515] leading-none"
              style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700 }}>
              Inquib
            </div>
            <div className="text-[9px] tracking-[3px] text-[#777] uppercase font-semibold mt-0.5">
              Restaurant
            </div>
          </div>
        </a>

        {/* Nav links — 32px gap */}
        <nav className="flex items-center" style={{gap:"32px"}} aria-label="Main navigation">
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} onClick={(e) => handleNavClick(e, href)}
              className={`text-[13px] font-semibold uppercase tracking-wide transition-colors relative pb-0.5 whitespace-nowrap ${
                active === href
                  ? "text-[#E8600A] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#E8600A]"
                  : "text-[#151515] hover:text-[#E8600A]"
              }`}>
              {label}
            </a>
          ))}
        </nav>

        {/* Right — cart + button, 16px apart */}
        <div className="flex items-center shrink-0" style={{gap:"16px"}}>
          <button aria-label={`Cart with ${cartCount} items`}
            className="relative flex items-center justify-center w-9 h-9">
            <ShoppingCart size={19} className="text-[#151515]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#E8600A] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <a href="#reservation" onClick={(e) => handleNavClick(e, "#reservation")}
            className="inline-flex items-center bg-[#E8600A] text-white text-[12px] font-semibold uppercase tracking-wide px-5 py-2.5 rounded-full hover:bg-[#cf5509] transition-colors whitespace-nowrap">
            Book a Table
          </a>
        </div>
      </div>

      {/* ── Mobile ── */}
      <div className="container-site lg:hidden flex items-center justify-between" style={{height:"64px"}}>
        <a href="#home" onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-2 shrink-0">
          <Logo size={38} />
          <div className="leading-none">
            <div className="text-[22px] text-[#151515] leading-none"
              style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700 }}>Inquib</div>
            <div className="text-[8px] tracking-[3px] text-[#777] uppercase font-semibold mt-0.5">Restaurant</div>
          </div>
        </a>
        <div className="flex items-center gap-3">
          <button aria-label={`Cart with ${cartCount} items`} className="relative flex items-center justify-center w-8 h-8">
            <ShoppingCart size={17} className="text-[#151515]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#E8600A] text-white text-[8px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="text-[#151515]">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden bg-white border-t border-[#EEEEEE] px-6 py-4 flex flex-col gap-4">
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} onClick={(e) => handleNavClick(e, href)}
              className={`text-[13px] font-semibold uppercase tracking-wide ${active === href ? "text-[#E8600A]" : "text-[#151515]"}`}>
              {label}
            </a>
          ))}
          <a href="#reservation" onClick={(e) => handleNavClick(e, "#reservation")}
            className="mt-1 inline-flex justify-center bg-[#E8600A] text-white text-[12px] font-semibold uppercase tracking-wide px-5 py-2.5 rounded-full">
            Book a Table
          </a>
        </nav>
      )}
    </header>
  )
}
