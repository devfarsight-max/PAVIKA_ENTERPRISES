import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

function LogoMark({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const image = new Image()
    image.src = '/pavika-logo.jpeg'
    image.onload = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const context = canvas.getContext('2d', { willReadFrequently: true })
      canvas.width = image.naturalWidth
      canvas.height = image.naturalHeight
      context.drawImage(image, 0, 0)
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height)
      const [bgR, bgG, bgB] = pixels.data

      for (let index = 0; index < pixels.data.length; index += 4) {
        const distance = Math.hypot(
          pixels.data[index] - bgR,
          pixels.data[index + 1] - bgG,
          pixels.data[index + 2] - bgB
        )
        if (distance < 20) pixels.data[index + 3] = 0
        else if (distance < 42) pixels.data[index + 3] = Math.round(((distance - 20) / 22) * 255)
      }
      context.putImageData(pixels, 0, 0)
    }
  }, [])

  return <canvas ref={canvasRef} className={`logo-mark ${className}`} role="img" aria-label="Pavika Enterprises" />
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
      <div><b>Contact</b><a href="tel:+919196055019">+91 91960 55019</a><a href="mailto:piku.chidda21@gmail.com">piku.chidda21@gmail.com</a><span>EWS 4557, Awas Vikas 3,<br />Panki Road, Kalyanpur,<br />Kanpur – 208017</span></div>
    </div>
    <div className="shell copyright"><span>© {new Date().getFullYear()} Pavika Enterprises</span><span>B2B trading & supply solutions</span></div>
  </footer>
}

export function Layout({ children }) {
  const { pathname } = useLocation()
  return <><Header /><main key={pathname}>{children}</main><Footer /></>
}
