import { useState, useEffect } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

const CATEGORY_LABELS = {
  sarees: 'Sarees',
  kurtas: 'Kurta Sets',
  lehengas: 'Lehengas',
  suits: 'Salwar Suits',
  western: 'Western Fusion',
  accessories: 'Accessories',
}

export default function Shop() {
  const { category } = useParams()
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('search') || ''
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [sort, setSort] = useState('')
  const [activeCategory, setActiveCategory] = useState(category || '')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    setActiveCategory(category || '')
  }, [category])

  useEffect(() => {
    setLoading(true)
    const params = new URLSearchParams()
    if (activeCategory) params.set('category', activeCategory)
    if (searchQuery) params.set('search', searchQuery)
    if (sort) params.set('sort', sort)
    fetch(`/api/products?${params}`)
      .then(r => r.json())
      .then(d => { setProducts(d.products || []); setLoading(false) })
      .catch(() => { setProducts([]); setLoading(false) })
  }, [activeCategory, sort, searchQuery])

  const title = searchQuery
    ? `Search: "${searchQuery}"`
    : activeCategory
      ? CATEGORY_LABELS[activeCategory] || activeCategory
      : 'All Collections'

  return (
    <>
      <div className="shop-hero">
        <h1>{title}</h1>
        <p>{products.length} products found</p>
        <div className="shop-breadcrumb">
          <Link to="/">Home</Link> &nbsp;/&nbsp; <Link to="/shop">Shop</Link>
          {activeCategory && <>&nbsp;/&nbsp; <span>{CATEGORY_LABELS[activeCategory]}</span></>}
        </div>
      </div>

      <div className="shop-content">
        <aside className={`shop-sidebar ${sidebarOpen ? 'open' : ''}`}>
          {sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(false)}
              style={{ position: 'absolute', top: '24px', right: '24px', fontSize: '1.3rem' }}
            >&#10005;</button>
          )}
          <div className="filter-group">
            <h4>Category</h4>
            <div className="filter-options">
              <div
                className={`filter-option ${!activeCategory ? 'active' : ''}`}
                onClick={() => { setActiveCategory(''); setSidebarOpen(false) }}
              >
                All Products
              </div>
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <div
                  key={key}
                  className={`filter-option ${activeCategory === key ? 'active' : ''}`}
                  onClick={() => { setActiveCategory(key); setSidebarOpen(false) }}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <h4>Price Range</h4>
            <div className="filter-options">
              <div className="filter-option" onClick={() => setSort('price_low')}>Under &#8377;2,000</div>
              <div className="filter-option" onClick={() => setSort('price_low')}>&#8377;2,000 - &#8377;5,000</div>
              <div className="filter-option" onClick={() => setSort('price_high')}>&#8377;5,000 - &#8377;15,000</div>
              <div className="filter-option" onClick={() => setSort('price_high')}>Above &#8377;15,000</div>
            </div>
          </div>
          <div className="filter-group">
            <h4>Occasion</h4>
            <div className="filter-options">
              <div className="filter-option">Wedding</div>
              <div className="filter-option">Festival</div>
              <div className="filter-option">Casual</div>
              <div className="filter-option">Party</div>
              <div className="filter-option">Office</div>
            </div>
          </div>
        </aside>

        <div>
          <div className="shop-toolbar">
            <button className="mobile-filter-btn" onClick={() => setSidebarOpen(true)}>
              &#9776; Filters
            </button>
            <div className="shop-count">{products.length} products</div>
            <div className="shop-sort">
              <select value={sort} onChange={e => setSort(e.target.value)}>
                <option value="">Sort by: Relevance</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Biggest Discount</option>
                <option value="newest">New Arrivals</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="loading-grid">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="skeleton skeleton-card" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#999' }}>
              <p style={{ fontSize: '1.2rem', marginBottom: '12px' }}>No products found</p>
              <Link to="/shop" className="btn-primary" style={{ display: 'inline-block' }}>Browse All</Link>
            </div>
          ) : (
            <div className="products-grid">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
