import { useState } from 'react'
import './Newsletter.css'

export default function Newsletter({ onSubscribe }) {
  const [name,  setName]       = useState('')
  const [email, setEmail]      = useState('')
  const [done,  setDone]       = useState(false)

  const handleSubmit = () => {
    if (!email) return
    setDone(true)
    onSubscribe?.()
  }

  return (
    <section className="newsletter-section">
      <div className="container">
        <div className="newsletter-inner">
          {/* Left: Text */}
          <div className="newsletter-text">
            <span className="section-label">Get Recipes &amp; Wellness Tips</span>
            <div className="newsletter-offer">
              <strong>10% Off</strong>
              <span>Your first order when you subscribe</span>
            </div>
            <h2>Join the Maysarnaturals<br />Wellness Community</h2>
            <p>
              Subscribe to receive Ayurvedic health tips, seasonal recipes,
              exclusive discounts, and early access to new launches.
            </p>
            <div className="newsletter-perks">
              {['Free Ayurvedic E-Book', 'Weekly Health Digest', 'Exclusive Subscriber Deals'].map(p => (
                <div className="newsletter-perk" key={p}>
                  <i className="fa-solid fa-check" /> {p}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="newsletter-form">
            <h3>{done ? '🎉 Youre subscribed!' : 'Get Your 10% Off Coupon'}</h3>
            <p>
              {done
                ? 'Thank you! Your discount code has been sent to your email.'
                : 'Enter your details below and well send the code instantly.'}
            </p>

            {!done && (
              <>
                <div className="form-row">
                  <input
                    className="form-input"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                  />
                </div>
                <div className="form-row">
                  <input
                    className="form-input"
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                  <button className="btn btn-gold" onClick={handleSubmit}>
                    Subscribe
                  </button>
                </div>
                <p className="newsletter-note">
                  🔒 No spam, ever. Unsubscribe anytime.
                </p>
              </>
            )}

            <div className="newsletter-divider"><span>or follow us</span></div>
            <div className="social-pills">
              {[
                { icon: 'fa-brands fa-instagram', label: 'Instagram' },
                { icon: 'fa-brands fa-youtube',   label: 'YouTube'   },
                { icon: 'fa-brands fa-whatsapp',  label: 'WhatsApp'  },
              ].map(s => (
                <a key={s.label} href="#" className="social-pill">
                  <i className={s.icon} /> {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}