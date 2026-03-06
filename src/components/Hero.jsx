import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const bgRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef.current) return
      const y = window.scrollY
      if (y < window.innerHeight) {
        bgRef.current.style.transform = `translateY(${y * 0.3}px)`
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="hero">
      <div className="hero-bg" ref={bgRef} />
      <div className="hero-overlay" />

      <div className="container hero-content">
        <div className="hero-badge">
          <i className="fa-solid fa-award" />
          Ayurveda Certified — Est. 2012
        </div>

        <h1>
          Ancient Wisdom,<br />
          <em>Natural Healing</em><br />
          Modern Wellness
        </h1>

        <p>
          Rooted in the 5,000-year-old science of Ayurveda, Maysarnaturals brings you
          pure, ethically sourced herbal remedies for every wellness need.
        </p>

        <div className="hero-btns">
          <a href="#concerns" className="btn btn-gold">
            <i className="fa-solid fa-leaf" /> Shop by Concern
          </a>
          <a href="#" className="btn btn-outline-white">
            Explore All Products
          </a>
        </div>

        <div className="hero-stats">
          {[
            { value: '5000+', label: 'Happy Customers' },
            { value: '300+',  label: 'Herbal Products' },
            { value: '12+',   label: 'Years of Excellence' },
            { value: '100%',  label: 'Natural Ingredients' },
          ].map(s => (
            <div className="hero-stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Review Card */}
      <div className="hero-floating-card">
        <div className="rating-row">
          {[...Array(5)].map((_, i) => (
            <i key={i} className="fa-solid fa-star" />
          ))}
        </div>
        <strong>Highly Recommended</strong>
        <span className="card-sub">by Ayurvedic Practitioners</span>
        <div className="avatar-row">
          <div className="avatar-stack">
            {['R','P','S'].map(l => <div key={l} className="av">{l}</div>)}
          </div>
          <span>+4.9 avg rating</span>
        </div>
      </div>

      <div className="hero-scroll">
        <span>Scroll</span>
        <i className="fa-solid fa-chevron-down" />
      </div>
    </section>
  )
}