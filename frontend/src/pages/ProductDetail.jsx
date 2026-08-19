import { useState, useEffect, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [qty, setQty] = useState(1)
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()
  const imgRef = useRef(null)

  useEffect(() => {
    setLoading(true)
    fetch(`/api/products/${id}`)
      .then(r => r.json())
      .then(d => {
        if (d.error) { setLoading(false); return }
        setProduct(d)
        setRelated(d.related || [])
        setSelectedSize(d.sizes?.[0] || '')
        setSelectedColor(d.colors?.[0] || '')
        setSelectedImage(0)
        setQty(1)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  const handleImageMouseMove = (e) => {
    const img = imgRef.current
    if (!img) return
    const rect = img.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    img.querySelector('img').style.transformOrigin = `${x}% ${y}%`
  }

  const handleAddToCart = () => {
    if (!product) return
    addItem(product, selectedSize, selectedColor, qty)
  }

  if (loading) {
    return (
      <div className="pd-container">
        <div className="skeleton" style={{ height: '500px', borderRadius: '16px' }} />
        <div>
          <div className="skeleton" style={{ height: '30px', width: '60%', marginBottom: '16px' }} />
          <div className="skeleton" style={{ height: '20px', width: '40%', marginBottom: '16px' }} />
          <div className="skeleton" style={{ height: '40px', width: '30%', marginBottom: '24px' }} />
          <div className="skeleton" style={{ height: '80px', marginBottom: '24px' }} />
          <div className="skeleton" style={{ height: '48px', width: '100%' }} />
        </div>
      </div>
    )
  }

  if (!product) return null

  const images = product.images || [product.image]

  return (
    <>
      <div className="pd-container">
        <div className="pd-gallery">
          <div className="pd-main-image" ref={imgRef} onMouseMove={handleImageMouseMove}>
            <img src={images[selectedImage]} alt={product.name} />
          </div>
          {images.length > 1 && (
            <div className="pd-thumbnails">
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`pd-thumb ${i === selectedImage ? 'active' : ''}`}
                  onClick={() => setSelectedImage(i)}
                >
                  <img src={img} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pd-info">
          <div className="pd-breadcrumb">
            <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <Link to={`/shop/${product.category}`}>{product.category}</Link> / <span>{product.name}</span>
          </div>

          <h1 className="pd-name">{product.name}</h1>

          <div className="pd-rating">
            <span className="stars">{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}</span>
            <span>{product.rating} ({product.reviews} reviews)</span>
          </div>

          <div className="pd-price-row">
            <span className="pd-price">&#8377;{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="pd-original-price">&#8377;{product.originalPrice.toLocaleString('en-IN')}</span>
                <span className="pd-discount">{product.discount}% OFF</span>
              </>
            )}
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '-12px', marginBottom: '20px' }}>Inclusive of all taxes</p>

          <p className="pd-description">{product.description}</p>

          {product.sizes?.length > 0 && (
            <div className="pd-option-group">
              <div className="pd-option-label">Size: <span style={{ fontWeight: 400, color: 'var(--text-light)' }}>{selectedSize}</span></div>
              <div className="pd-sizes">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    className={`pd-size-btn ${selectedSize === s ? 'active' : ''}`}
                    onClick={() => setSelectedSize(s)}
                  >{s}</button>
                ))}
              </div>
            </div>
          )}

          {product.colors?.length > 0 && (
            <div className="pd-option-group">
              <div className="pd-option-label">Color: <span style={{ fontWeight: 400, color: 'var(--text-light)' }}>{selectedColor}</span></div>
              <div className="pd-colors">
                {product.colors.map(c => (
                  <button
                    key={c}
                    className={`pd-color-btn ${selectedColor === c ? 'active' : ''}`}
                    onClick={() => setSelectedColor(c)}
                  >{c}</button>
                ))}
              </div>
            </div>
          )}

          <div className="pd-qty-row">
            <div className="pd-qty">
              <button onClick={() => setQty(q => Math.max(1, q - 1))}>-</button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => q + 1)}>+</button>
            </div>
            <button className="pd-add-btn" onClick={handleAddToCart}>
              ADD TO BAG &mdash; &#8377;{(product.price * qty).toLocaleString('en-IN')}
            </button>
          </div>

          <div className="pd-features">
            <div className="pd-feature">
              <div className="pd-feature-icon">&#128666;</div>
              Free Shipping
            </div>
            <div className="pd-feature">
              <div className="pd-feature-icon">&#128260;</div>
              Easy Returns
            </div>
            <div className="pd-feature">
              <div className="pd-feature-icon">&#128176;</div>
              COD Available
            </div>
          </div>

          <div className="pd-meta">
            <div className="pd-meta-item"><strong>Fabric</strong> {product.fabric}</div>
            <div className="pd-meta-item"><strong>Occasion</strong> {product.occasion}</div>
            <div className="pd-meta-item"><strong>Care</strong> {product.care}</div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related-section">
          <h2 className="section-title" style={{ fontFamily: 'var(--font-heading)' }}>You May Also Like</h2>
          <div className="products-grid" style={{ maxWidth: '1300px', margin: '0 auto' }}>
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </>
  )
}
