import './Testimonials.css'

const REVIEWS = [
  { text: "Maysarnaturals has completely transformed my health journey. The Ashwagandha capsules reduced my stress levels dramatically within just 3 weeks. I've never felt so calm and focused!", name: 'Priya Sharma',  loc: 'Jaipur, Rajasthan',     initials: 'PS', rating: 5 },
  { text: "I've been using the Keshraj Hair Oil for two months now and the difference is remarkable. My hair fall has reduced by almost 80% and my scalp feels nourished and healthy.",          name: 'Rohit Verma',   loc: 'Mumbai, Maharashtra',   initials: 'RV', rating: 5 },
  { text: "The Neem Karela Jamun juice helped bring my blood sugar levels under control naturally. My doctor was pleasantly surprised. Genuine Ayurvedic quality at a reasonable price.",         name: 'Sunita Devi',   loc: 'Lucknow, UP',           initials: 'SD', rating: 5 },
  { text: "Shatavari tablets have been a game-changer for my PCOS. My hormonal balance has improved and my cycles are now regular for the first time in years. Truly life-changing!",            name: 'Ananya Singh',  loc: 'Delhi, NCR',            initials: 'AS', rating: 5 },
  { text: "Quality products with visible results. The Triphala Churna has improved my digestion immensely. No more bloating or acidity. Fast delivery and excellent packaging too!",              name: 'Jacob Thomas',  loc: 'Kochi, Kerala',         initials: 'JT', rating: 4 },
  { text: "The ArthroFlex joint tablets have provided tremendous relief from knee pain. After 6 weeks I can walk comfortably again. All natural, no side effects — outstanding product!",         name: 'Esther George', loc: 'Chennai, Tamil Nadu',   initials: 'EG', rating: 5 },
]

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="testimonials-header reveal">
          <span className="section-label">What Our Customers Say</span>
          <h2 className="section-title">Real Results, Real People</h2>
        </div>

        <div className="rating-summary reveal">
          <span className="rating-big">4.9</span>
          <div>
            <div className="rating-stars">
              {[1,2,3,4].map(i => <i key={i} className="fa-solid fa-star" />)}
              <i className="fa-solid fa-star-half-stroke" />
            </div>
            <small>Based on 5,000+ verified reviews</small>
          </div>
        </div>

        <div className="testimonials-grid reveal">
          {REVIEWS.map(r => (
            <div className="testimonial-card" key={r.name}>
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">{r.text}</p>
              <div className="testimonial-footer">
                <div className="testimonial-avatar">{r.initials}</div>
                <div>
                  <div className="testimonial-author">{r.name}</div>
                  <div className="testimonial-loc">{r.loc}</div>
                  <div className="testimonial-stars">
                    {Array(r.rating).fill(null).map((_, i) => (
                      <i key={i} className="fa-solid fa-star" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}