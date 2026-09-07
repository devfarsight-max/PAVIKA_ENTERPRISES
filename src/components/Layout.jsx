import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

function LogoMark({ className = '' }) {
  return <img src="/super-prima-logo-plain.png" className={`logo-mark ${className}`} alt="Super-Prima Metals Private Limited" width="1536" height="1024" />
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const links = [['/', 'Home'], ['/about', 'About'], ['/products', 'Products'], ['/services', 'Services']]

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 56)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return <header className={`nav shell ${scrolled ? 'nav-scrolled' : ''}`}>
    <Link className="brand" to="/" aria-label="Pavika Enterprises home"><LogoMark /></Link>
    <nav className={open ? 'open' : ''}>
      {links.map(([to, name]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{name}</NavLink>)}
      <Link className="nav-cta" to="/contact" onClick={() => setOpen(false)}>Request a quote <ArrowUpRight size={16} /></Link>
    </nav>
    <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
  </header>
}

export function Footer() {
  return <footer>
    <div className="shell footer-grid">
      <div className="footer-brand"><Link className="brand brand-footer" to="/"><LogoMark /></Link><p>Reliable sourcing. Suitable solutions.<br />Stronger business supply.</p></div>
      <div><b>Company</b><Link to="/about">About</Link><Link to="/services">Services</Link><Link to="/contact">Contact</Link></div>
      <div><b>Capabilities</b><Link to="/products">Product sourcing</Link><span>Direct supply</span><span>Commission trading</span></div>
      <div><b>Contact</b><a href="tel:+917875155370">+91 78751 55370</a><a href="mailto:sunetrasardar123@gmail.com">sunetrasardar123@gmail.com</a><span>EWS 4557, Awas Vikas 3,<br />Panki Road, Kalyanpur,<br />Kanpur – 208017</span></div>
    </div>
    <div className="shell copyright"><span>© {new Date().getFullYear()} Pavika Enterprises</span><span>B2B trading & supply solutions</span></div>
  </footer>
}

export function Layout({ children }) {
  const { pathname } = useLocation()
  return <><Header /><main key={pathname}>{children}</main><Footer /></>
}
