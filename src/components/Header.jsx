import { useState, useEffect } from 'react'
import './Header.css'

export default function Header({ cartCount, onCartClick }) {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [search, setSearch]       = useState('')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const navLinks = [
    { label: 'Home',            href: '#' },
    { label: 'Products',        href: '#' },
    { label: 'Shop by Concern', href: '#concerns' },
    { label: 'Categories',      href: '#categories' },
    { label: 'About',           href: '#about' },
    { label: 'Blog',            href: '#' },
    { label: 'Contact',         href: '#' },
  ]

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        🌿 Free Shipping on orders above ₹599 &nbsp;|&nbsp;{' '}
        <strong>Use code MAYSAR10</strong> for 10% OFF on first order &nbsp;|&nbsp; 100% Natural &amp; Ayurveda Certified
      </div>

      {/* Navbar */}
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <div className="navbar-inner">
            {/* Logo */}
            <a href="#" className="navbar-logo">
              <div className="logo-leaf" />
              Maysar<span>naturals</span>
            </a>

            {/* Desktop Nav */}
            <ul className="navbar-nav">
              {navLinks.map(link => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="navbar-actions">
              <div className="search-wrap">
                <i className="fa-solid fa-magnifying-glass" />
                <input
                  type="text"
                  placeholder="Search herbs, products..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <button className="icon-btn" title="Account">
                <i className="fa-regular fa-user" />
              </button>
              <button className="icon-btn" title="Wishlist">
                <i className="fa-regular fa-heart" />
              </button>
              <button className="icon-btn" title="Cart" onClick={onCartClick}>
                <i className="fa-solid fa-bag-shopping" />
                <span className="cart-badge">{cartCount}</span>
              </button>
              <button
                className="hamburger"
                onClick={() => setMenuOpen(true)}
                title="Menu"
                aria-label="Open Menu"
              >
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <button
          className="mobile-menu-close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close Menu"
        >
          <i className="fa-solid fa-xmark" />
        </button>
        <nav>
          {navLinks.map(link => (
            <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div style={{ marginTop: '32px' }}>
          <a href="#" className="btn btn-primary">
            <i className="fa-solid fa-bag-shopping" /> View Cart ({cartCount})
          </a>
        </div>
      </div>
    </>
  )
}