import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const [liked, setLiked] = useState(false)
  const cardRef = useRef(null)
  const { addItem } = useCart()

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20
    card.style.transform = `perspective(800px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`
  }

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)'
    }
  }

  const handleQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const size = product.sizes[0]
    const color = product.colors[0]
    addItem(product, size, color)
  }

  const badges = []
  if (product.tags?.includes('new')) badges.push({ label: 'NEW', cls: 'badge-new' })
  if (product.discount >= 30) badges.push({ label: `${product.discount}% OFF`, cls: 'badge-sale' })
  if (product.tags?.includes('trending')) badges.push({ label: 'TRENDING', cls: 'badge-trending' })
  if (product.tags?.includes('premium')) badges.push({ label: 'PREMIUM', cls: 'badge-premium' })

  return (
    <Link to={`/product/${product.id}`}>
      <div
        className="product-card"
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="product-card-image">
          <img src={product.image} alt={product.name} loading="lazy" />
          {badges.length > 0 && (
            <div className="product-badges">
              {badges.slice(0, 2).map(b => (
                <span key={b.label} className={`badge ${b.cls}`}>{b.label}</span>
              ))}
            </div>
          )}
          <button
            className={`product-wishlist ${liked ? 'liked' : ''}`}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setLiked(!liked) }}
          >
            {liked ? '&#10084;' : '&#9825;'}
          </button>
          <div className="product-quick-actions">
            <button className="quick-add-btn" onClick={handleQuickAdd}>
              ADD TO BAG
            </button>
          </div>
        </div>
        <div className="product-card-info">
          <div className="product-card-category">{product.category}</div>
          <h3 className="product-card-name">{product.name}</h3>
          <div className="product-card-rating">
            <span className="stars">{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}</span>
            <span>({product.reviews})</span>
          </div>
          <div className="product-card-price">
            <span className="price-current">&#8377;{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="price-original">&#8377;{product.originalPrice.toLocaleString('en-IN')}</span>
                <span className="price-discount">{product.discount}% off</span>
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
