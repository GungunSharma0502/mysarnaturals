import { useState, useRef, useEffect, useCallback } from 'react'
import './Products.css'

const FEATURED = [
  { img: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=400&q=80', tag: 'Bestseller', tagClass: 'gold', name: 'Ashwagandha Root Extract', sub: '500mg | 60 Capsules', rating: 4.9, reviews: 248, price: '₹499', oldPrice: '₹699' },
  { img: 'https://images.unsplash.com/photo-1526207405568-e6e3bad7f259?auto=format&fit=crop&w=400&q=80', tag: 'New', tagClass: '', name: 'Triphala Churna', sub: 'Digestive & Detox | 200g', rating: 4.7, reviews: 183, price: '₹329', oldPrice: '₹449' },
  { img: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=400&q=80', tag: 'Popular', tagClass: '', name: 'Turmeric Curcumin Plus', sub: 'with BioPerine | 60 Caps', rating: 4.8, reviews: 312, price: '₹449', oldPrice: '₹599' },
  { img: 'https://images.unsplash.com/photo-1563241527-3003f090cd1e?auto=format&fit=crop&w=400&q=80', tag: 'Organic', tagClass: '', name: 'Brahmi Memory Booster', sub: 'Brain & Cognitive Health | 60 Caps', rating: 4.6, reviews: 156, price: '₹399', oldPrice: '₹549' },
]

const BESTSELLERS = [
  { img: 'https://images.unsplash.com/photo-1559181567-c3190ca9d9da?auto=format&fit=crop&w=400&q=80', tag: 'Top Rated', tagClass: 'gold', name: 'Neem Karela Jamun Juice', sub: 'Diabetes & Blood Sugar | 500ml', rating: 4.9, reviews: 421, price: '₹279', oldPrice: '₹399' },
  { img: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=400&q=80', tag: 'Bestseller', tagClass: 'gold', name: 'Keshraj Hair Oil', sub: 'Bhringraj & Brahmi | 100ml', rating: 4.8, reviews: 295, price: '₹349', oldPrice: '₹499' },
  { img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=400&q=80', tag: 'New', tagClass: '', name: 'Stress Guard Tablets', sub: 'Ashwagandha & Jatamansi | 60 Tabs', rating: 4.7, reviews: 189, price: '₹529', oldPrice: '₹699' },
  { img: 'https://images.unsplash.com/photo-1598182198871-d3f4ab4fd181?auto=format&fit=crop&w=400&q=80', tag: 'Pure', tagClass: '', name: "Shatavari Women's Care", sub: "Hormonal Balance | 60 Caps", rating: 4.9, reviews: 367, price: '₹459', oldPrice: '₹619' },
  { img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80', tag: 'Organic', tagClass: '', name: 'Tulsi Green Tea', sub: 'Immunity & Antioxidant | 25 Bags', rating: 4.6, reviews: 144, price: '₹199', oldPrice: '₹279' },
  { img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80', tag: 'Sale', tagClass: 'red', name: 'ArthroFlex Joint Support', sub: 'Shallaki & Guggul | 60 Caps', rating: 4.8, reviews: 223, price: '₹599', oldPrice: '₹799' },
]

function Stars({ rating }) {
  return (
    <>
      {[1,2,3,4,5].map(i => (
        <i key={i} className={`fa-solid fa-star${i > Math.round(rating) ? '-half-stroke' : ''}`} />
      ))}
    </>
  )
}

function ProductCard({ product, onAddToCart }) {
  const [wished, setWished] = useState(false)

  return (
    <div className="product-card">
      <div className="product-card-img">
        <img src={product.img} alt={product.name} loading="lazy" />
        {product.tag && (
          <span className={`product-tag ${product.tagClass}`}>{product.tag}</span>
        )}
        <button
          className="product-wishlist"
          onClick={() => setWished(w => !w)}
          style={{ color: wished ? 'var(--red)' : '' }}
        >
          <i className={wished ? 'fa-solid fa-heart' : 'fa-regular fa-heart'} />
        </button>
      </div>
      <div className="product-card-body">
        <div className="product-rating">
          <Stars rating={product.rating} />
          <span>({product.reviews})</span>
        </div>
        <h4 className="product-name">{product.name}</h4>
        <p className="product-sub">{product.sub}</p>
        <div className="product-footer">
          <div className="product-price">
            <span className="old-price">{product.oldPrice}</span>
            {product.price}
          </div>
          <button className="add-to-cart" onClick={() => onAddToCart(product.name)}>
            <i className="fa-solid fa-plus" />
          </button>
        </div>
      </div>
    </div>
  )
}

function BestsellersSlider({ products, onAddToCart }) {
  const [current, setCurrent] = useState(0)
  const trackRef = useRef(null)
  const timerRef = useRef(null)

  const visibleCount = () => {
    if (window.innerWidth < 460) return 1
    if (window.innerWidth < 760) return 2
    if (window.innerWidth < 1100) return 3
    return 4
  }
  const totalSlides = () => Math.ceil(products.length / visibleCount())

  const goTo = useCallback((index) => {
    const total = totalSlides()
    const next = Math.max(0, Math.min(index, total - 1))
    setCurrent(next)
    if (trackRef.current) {
      const cardW = trackRef.current.children[0]?.offsetWidth + 20 || 0
      trackRef.current.style.transform = `translateX(-${next * visibleCount() * cardW}px)`
    }
  }, [products.length])

  useEffect(() => {
    timerRef.current = setInterval(() => goTo((current + 1) % totalSlides()), 5000)
    return () => clearInterval(timerRef.current)
  }, [current, goTo])

  const pauseAuto = () => clearInterval(timerRef.current)

  return (
    <div className="slider-outer" onMouseEnter={pauseAuto}>
      <button className="slider-arrow left" onClick={() => goTo(current - 1)}>
        <i className="fa-solid fa-chevron-left" />
      </button>

      <div className="slider-wrap">
        <div className="slider-track" ref={trackRef}>
          {products.map((p, i) => (
            <ProductCard key={i} product={p} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>

      <button className="slider-arrow right" onClick={() => goTo(current + 1)}>
        <i className="fa-solid fa-chevron-right" />
      </button>

      <div className="slider-dots">
        {Array.from({ length: totalSlides() }).map((_, i) => (
          <button
            key={i}
            className={`slider-dot${i === current ? ' active' : ''}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  )
}

export default function Products({ onAddToCart }) {
  return (
    <>
      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header reveal">
            <div>
              <span className="section-label">Eco-Friendly, Planet-Friendly</span>
              <h2 className="section-title">Trending Products</h2>
            </div>
            <a href="#" className="view-all-link">
              View All <i className="fa-solid fa-arrow-right" />
            </a>
          </div>
          <div className="products-grid reveal">
            {FEATURED.map((p, i) => (
              <ProductCard key={i} product={p} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bestsellers-section" id="bestsellers">
        <div className="container">
          <div className="section-header reveal">
            <div>
              <span className="section-label">Customer Favourites</span>
              <h2 className="section-title">Best Sellers</h2>
            </div>
            <a href="#" className="view-all-link">
              View All <i className="fa-solid fa-arrow-right" />
            </a>
          </div>
          <BestsellersSlider products={BESTSELLERS} onAddToCart={onAddToCart} />
        </div>
      </section>
    </>
  )
}