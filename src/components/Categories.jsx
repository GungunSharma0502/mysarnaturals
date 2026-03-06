import './Categories.css'

const CATEGORIES = [
  { img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=400&q=80', name: 'Herbal Supplements', count: '120+ Products' },
  { img: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=400&q=80', name: 'Essential Oils',      count: '45+ Products'  },
  { img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80', name: 'Ayurvedic Teas',      count: '30+ Products'  },
  { img: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=400&q=80', name: 'Natural Face Care',   count: '55+ Products'  },
  { img: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=400&q=80', name: 'Hair & Scalp',        count: '38+ Products'  },
  { img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=400&q=80', name: 'Body & Wellness',     count: '70+ Products'  },
]

export default function Categories() {
  return (
    <section className="categories-section" id="categories">
      <div className="container">
        <div className="reveal" style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:'16px' }}>
          <div>
            <span className="section-label">Explore Our Range</span>
            <h2 className="section-title">Browse by Category</h2>
            <p className="section-subtitle">
              Thoughtfully curated Ayurvedic collections for every wellness need
            </p>
          </div>
          <a href="#" className="view-all-link">
            All Categories <i className="fa-solid fa-arrow-right" />
          </a>
        </div>

        <div className="categories-grid reveal">
          {CATEGORIES.map(cat => (
            <div className="category-card" key={cat.name}>
              <img src={cat.img} alt={cat.name} loading="lazy" />
              <div className="category-overlay" />
              <div className="category-label">
                <h4>{cat.name}</h4>
                <span className="cat-count">{cat.count}</span>
                <div className="cat-arrow">
                  <i className="fa-solid fa-arrow-right" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}