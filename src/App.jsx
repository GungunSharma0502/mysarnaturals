import { useState, useEffect, useCallback } from 'react'
import Header        from './components/Header.jsx'
import Hero          from './components/Hero.jsx'
import Products      from './components/Products.jsx'
import Concerns      from './components/Concerns.jsx'
import Categories    from './components/Categories.jsx'
import About         from './components/About.jsx'
import Testimonials  from './components/Testimonials.jsx'
import Newsletter    from './components/Newsletter.jsx'
import Footer        from './components/Footer.jsx'

/* ---- Toast component ---- */
function Toast({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className="toast">
          <i className="fa-solid fa-circle-check" />
          {t.message}
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [cartCount, setCartCount] = useState(3)
  const [toasts,    setToasts]    = useState([])

  /* Toast helper */
  const showToast = useCallback((msg) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message: msg }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000)
  }, [])

  /* Add to cart */
  const handleAddToCart = useCallback((productName) => {
    setCartCount(c => c + 1)
    showToast(`Added "${productName}" to cart!`)
  }, [showToast])

  /* Cart click */
  const handleCartClick = useCallback(() => {
    showToast(`You have ${cartCount} item(s) in your cart!`)
  }, [cartCount, showToast])

  /* Subscribe */
  const handleSubscribe = useCallback(() => {
    showToast('Subscribed! Check your email for 10% off code 🎉')
  }, [showToast])

  /* Scroll reveal */
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    const observe = () => {
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    }
    observe()
    // Re-observe on dynamic renders
    const timer = setTimeout(observe, 500)
    return () => { clearTimeout(timer); observer.disconnect() }
  }, [])

  return (
    <>
      <Header cartCount={cartCount} onCartClick={handleCartClick} />

      <main>
        <Hero />
        <Products    onAddToCart={handleAddToCart} />
        <Concerns    />
        <Categories  />
        <About       />
        <Testimonials />
        <Newsletter  onSubscribe={handleSubscribe} />
      </main>

      <Footer />

      {/* Mobile Sticky CTA */}
      <div className="sticky-cta">
        <a href="tel:+911234567890" className="btn btn-outline">
          <i className="fa-solid fa-phone" /> Call Us
        </a>
        <a href="#" className="btn btn-primary">
          <i className="fa-solid fa-bag-shopping" /> Shop Now
        </a>
      </div>

      <Toast toasts={toasts} />
    </>
  )
}