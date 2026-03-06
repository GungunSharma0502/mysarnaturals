import './Footer.css'

export default function Footer() {
  const quickLinks  = ['Home','About Us','All Products','Best Sellers','New Arrivals','Blog & Wellness Tips','Ayurveda Guide']
  const categories  = ['Herbal Supplements','Essential Oils','Ayurvedic Teas','Natural Face Care','Hair & Scalp Care','Body & Wellness','Combo Packs']
  const customerCare = ['My Account','Track My Order','Returns & Refunds','Shipping Policy','FAQ','Contact Us','Consult an Expert']

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              Maysar<span>naturals</span>
            </a>
            <p>
              Maysarnaturals brings the ancient wisdom of Ayurveda to your doorstep.
              Pure, certified, and sustainably sourced herbal products for holistic wellness.
            </p>
            <div className="social-links">
              {['instagram','facebook-f','youtube','whatsapp','twitter'].map(s => (
                <a key={s} href="#" className="social-link">
                  <i className={`fa-brands fa-${s}`} />
                </a>
              ))}
            </div>
            <div className="footer-certifications">
              {[
                { icon: 'fa-certificate',    label: 'Ayush Ministry Certified'   },
                { icon: 'fa-shield-halved',  label: 'GMP Certified Manufacturing'},
                { icon: 'fa-leaf',           label: 'USDA Organic Certified'     },
              ].map(c => (
                <div key={c.label} className="cert-badge">
                  <i className={`fa-solid ${c.icon}`} />
                  <span>{c.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h5>Quick Links</h5>
            <ul>{quickLinks.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul>
          </div>

          {/* Categories */}
          <div className="footer-col">
            <h5>Categories</h5>
            <ul>{categories.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul>
          </div>

          {/* Customer Care */}
          <div className="footer-col">
            <h5>Customer Care</h5>
            <ul>{customerCare.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h5>Contact Us</h5>
            <ul>
              <li>
                <a href="tel:+911234567890" className="contact-link">
                  <i className="fa-solid fa-phone" /> +91 12345 67890
                </a>
              </li>
              <li>
                <a href="mailto:care@maysarnaturals.com" className="contact-link">
                  <i className="fa-solid fa-envelope" /> care@maysarnaturals.com
                </a>
              </li>
              <li>
                <a href="#" className="contact-link">
                  <i className="fa-solid fa-location-dot" />
                  Plot 14, Green Herbal Zone, Jaipur, Rajasthan 302001
                </a>
              </li>
            </ul>
            <p style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.4)', marginTop:'20px', marginBottom:'8px' }}>
              Accepted Payments
            </p>
            <div className="payment-badges">
              {['UPI','NetBanking','Cards','COD'].map(p => (
                <span key={p} className="pay-badge">{p}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© 2025 Maysarnaturals. All rights reserved. Made with <span style={{ color:'var(--gold)' }}>♥</span> in India.</p>
          <div className="footer-bottom-links">
            {['Privacy Policy','Terms of Service','Cookie Policy','Sitemap'].map(l => (
              <a key={l} href="#">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}