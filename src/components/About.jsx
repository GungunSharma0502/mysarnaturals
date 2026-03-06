import './About.css'

const GALLERY_IMGS = [
  'https://images.unsplash.com/photo-1598182198871-d3f4ab4fd181?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1563241527-3003f090cd1e?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1559181567-c3190ca9d9da?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80',
]

const WHY_US = [
  { icon: 'fa-leaf',        title: 'Natural & Pure',   desc: 'Zero chemicals. 100% plant-based Ayurvedic formulations.' },
  { icon: 'fa-flask',       title: 'Lab Tested',       desc: 'Every batch is third-party tested for potency and safety.' },
  { icon: 'fa-certificate', title: 'Ayush Certified',  desc: "Recognised by India's Ministry of Ayush." },
  { icon: 'fa-recycle',     title: 'Eco Packaging',    desc: 'Sustainable, biodegradable packaging for a greener planet.' },
]

const STORY_FEATS = [
  { icon: 'fa-leaf',        title: '100% Natural Ingredients',  desc: 'No synthetic additives, fillers, or artificial preservatives — ever.' },
  { icon: 'fa-certificate', title: 'GMP & Ayush Certified',     desc: 'Manufactured in ISO-certified facilities with Ayush-approved processes.' },
  { icon: 'fa-earth-asia',  title: 'Sustainably Sourced',       desc: "Ethically harvested from organic farms across India's herbal belts." },
]

export default function About() {
  return (
    <>
      {/* Brand Story */}
      <section className="story-section" id="about">
        <div className="container">
          <div className="story-inner">
            <div className="story-images reveal">
              <div className="story-badge">
                <strong>12+</strong>
                <span>Years of Pure Ayurveda</span>
              </div>
              <div className="story-img-main">
                <img src="https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=700&q=80" alt="Herb garden" />
              </div>
              <div className="story-img-secondary">
                <img src="https://images.unsplash.com/photo-1526207405568-e6e3bad7f259?auto=format&fit=crop&w=500&q=80" alt="Mortar and pestle" />
              </div>
            </div>

            <div className="story-text reveal">
              <span className="section-label">Our Story</span>
              <h2 className="section-title">We craft remedies you can<br />trust for generations to come</h2>
              <p>
                At Maysarnaturals, we believe nature holds the answer to every health challenge. Inspired by classical Ayurvedic texts and guided by modern research, we formulate each product with integrity, care, and an uncompromising commitment to purity.
              </p>
              <p>
                Every herb we use is ethically harvested, authentically tested, and lovingly prepared using sustainable methods that honour both your body and the planet.
              </p>

              <div className="story-features">
                {STORY_FEATS.map(f => (
                  <div className="story-feat" key={f.title}>
                    <div className="story-feat-icon">
                      <i className={`fa-solid ${f.icon}`} />
                    </div>
                    <div>
                      <h4>{f.title}</h4>
                      <p>{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a href="#" className="btn btn-primary" style={{ marginTop: '16px' }}>
                Learn Our Story <i className="fa-solid fa-arrow-right" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="why-us-section">
        <div className="container">
          <div className="why-us-grid reveal">
            {WHY_US.map(w => (
              <div className="why-us-item" key={w.title}>
                <div className="why-us-icon">
                  <i className={`fa-solid ${w.icon}`} />
                </div>
                <h4>{w.title}</h4>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="gallery-section">
        <div className="container">
          <div className="section-header reveal">
            <div>
              <span className="section-label">Thoughtful, Planet-Friendly Ideas</span>
              <h2 className="section-title">Gallery</h2>
            </div>
            <a href="#" className="view-all-link">
              View All <i className="fa-solid fa-arrow-right" />
            </a>
          </div>
          <div className="gallery-grid reveal">
            {GALLERY_IMGS.map((src, i) => (
              <div className="gallery-item" key={i}>
                <img src={src} alt={`Gallery ${i + 1}`} loading="lazy" />
                <div className="gallery-overlay">
                  <i className="fa-solid fa-plus" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="commitment-section">
        <div className="container">
          <div className="commitment-inner reveal">
            <div className="commitment-text">
              <span className="section-label">Our Commitment</span>
              <h2 className="section-title">Rooted in Nature,<br />Guided by Science</h2>
              <p>
                Discover our commitment to <strong>100% sustainable materials</strong>, low-impact production, and <strong>ethical sourcing partnerships</strong> — all crafted to support a healthier planet and a <strong>greener, more vital you.</strong>
              </p>
              <p>
                We partner directly with organic herb farmers across Rajasthan, Kerala, Uttarakhand, and Himachal Pradesh — ensuring fair wages, zero pesticides, and the freshest herbal ingredients possible.
              </p>
              <div style={{ display:'flex', gap:'16px', flexWrap:'wrap', marginTop:'24px' }}>
                <a href="#" className="btn btn-primary">Our Sourcing Story</a>
                <a href="#" className="btn btn-outline">Download Certificate</a>
              </div>
            </div>
            <div className="commitment-img">
              <img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=700&q=80" alt="Natural herbs and spices" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}