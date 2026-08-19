import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'

function RevealSection({ children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const timer = setTimeout(() => el.classList.add('visible'), 300)
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.unobserve(el) } },
      { threshold: 0.05, rootMargin: '50px' }
    )
    obs.observe(el)
    return () => { obs.disconnect(); clearTimeout(timer) }
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

export default function Home() {
  const [categories, setCategories] = useState([])
  const [featured, setFeatured] = useState([])
  const [newArrivals, setNewArrivals] = useState([])
  const [testimonials, setTestimonials] = useState([])

  useEffect(() => {
    fetch('/api/categories').then(r => r.json()).then(d => setCategories(d.categories || [])).catch(() => {})
    fetch('/api/featured').then(r => r.json()).then(d => setFeatured(d.products || [])).catch(() => {})
    fetch('/api/new-arrivals').then(r => r.json()).then(d => setNewArrivals(d.products || [])).catch(() => {})
    fetch('/api/testimonials').then(r => r.json()).then(d => setTestimonials(d.testimonials || [])).catch(() => {})
  }, [])

  const marqueeItems = ['Handcrafted with Love', 'Made in India', 'Premium Fabrics', 'Artisan Collections', 'Sustainable Fashion', 'Free Alterations', 'COD Available', 'Easy Returns']

  return (
    <>
      <Hero />

      {/* Features strip */}
      <section className="section" style={{ paddingTop: 0, paddingBottom: '40px' }}>
        <div className="features-strip">
          <div className="feature-item">
            <div className="feature-icon">&#128666;</div>
            <div className="feature-text"><h4>Free Shipping</h4><p>On orders above &#8377;999</p></div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">&#128260;</div>
            <div className="feature-text"><h4>Easy Returns</h4><p>7-day return policy</p></div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">&#128176;</div>
            <div className="feature-text"><h4>COD Available</h4><p>Cash on delivery</p></div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">&#128274;</div>
            <div className="feature-text"><h4>Secure Payment</h4><p>100% secure checkout</p></div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <RevealSection>
          <div className="section-header">
            <div className="section-label">Curated Collections</div>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">Explore our handpicked collections crafted by India's finest artisans</p>
          </div>
        </RevealSection>
        <RevealSection>
          <div className="categories-grid">
            {categories.map(cat => (
              <Link to={`/shop/${cat.id}`} key={cat.id} className="category-card">
                <img src={cat.image} alt={cat.name} loading="lazy" />
                <div className="category-overlay">
                  <div className="category-name">{cat.name}</div>
                  <div className="category-count">{cat.count}+ Products</div>
                </div>
                <div className="category-arrow">&#8594;</div>
              </Link>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* Marquee */}
      <div className="marquee-banner">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="marquee-item">
              <span className="dot" />{item}
            </span>
          ))}
        </div>
      </div>

      {/* Featured */}
      <section className="section">
        <RevealSection>
          <div className="section-header">
            <div className="section-label">Most Loved</div>
            <h2 className="section-title">Trending Now</h2>
            <p className="section-subtitle">Our customers' favorites — the pieces everyone's talking about</p>
          </div>
        </RevealSection>
        <RevealSection>
          <div className="products-grid">
            {featured.slice(0, 8).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/shop" className="btn-primary" style={{ display: 'inline-block' }}>View All Products</Link>
          </div>
        </RevealSection>
      </section>

      {/* Banner CTA */}
      <section className="banner-cta">
        <div className="banner-cta-decor" />
        <div className="banner-cta-decor" />
        <div className="banner-cta-content">
          <RevealSection>
            <h2>Bridal Season<br />is Here</h2>
            <p>Explore our exquisite bridal collection — from timeless Kanchipuram sarees to magnificent lehengas. Custom fitting available.</p>
            <Link to="/shop/lehengas" className="btn-primary">Shop Bridal Collection</Link>
          </RevealSection>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section">
        <RevealSection>
          <div className="section-header">
            <div className="section-label">Just Dropped</div>
            <h2 className="section-title">New Arrivals</h2>
            <p className="section-subtitle">Fresh styles added this week — be the first to wear them</p>
          </div>
        </RevealSection>
        <RevealSection>
          <div className="products-grid">
            {newArrivals.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </RevealSection>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <RevealSection>
          <div className="section-header">
            <div className="section-label">Love Letters</div>
            <h2 className="section-title">What Our Customers Say</h2>
          </div>
        </RevealSection>
        <RevealSection>
          <div className="testimonials-track">
            {testimonials.map(t => (
              <div key={t.id} className="testimonial-card">
                <div className="testimonial-quote">&ldquo;</div>
                <div className="testimonial-stars">{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.avatar}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-location">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <RevealSection>
          <div className="newsletter-box">
            <div className="newsletter-inner">
              <h3>Stay in Style</h3>
              <p>Subscribe for early access to new collections, exclusive offers, and styling tips.</p>
              <form className="newsletter-form" onSubmit={e => { e.preventDefault(); alert('Thank you for subscribing!') }}>
                <input type="email" placeholder="Enter your email address" required />
                <button type="submit">Subscribe</button>
              </form>
            </div>
          </div>
        </RevealSection>
      </section>
    </>
  )
}
