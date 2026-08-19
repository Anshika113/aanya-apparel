import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-particles">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>
      <div className="hero-decorative" />
      <div className="hero-decorative" />
      <div className="hero-decorative" />
      <div className="hero-content">
        <span className="hero-badge">New Festive Collection 2026</span>
        <h1 className="hero-title">
          Where <em>Tradition</em><br />Meets Trend
        </h1>
        <p className="hero-subtitle">
          Discover handcrafted ethnic wear that celebrates the artistry of India.
          From timeless Banarasi sarees to contemporary fusion — made for the modern Indian woman.
        </p>
        <div className="hero-buttons">
          <Link to="/shop" className="btn-primary">Explore Collection</Link>
          <Link to="/shop/lehengas" className="btn-outline">Bridal Edit</Link>
        </div>
      </div>
      <div className="hero-scroll">
        SCROLL
        <div className="hero-scroll-line" />
      </div>
    </section>
  )
}
