import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { totalItems, setIsOpen } = useCart()
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  return (
    <>
      <div className="announcement-bar">
        Free Shipping on orders above <span>&#8377;999</span> &nbsp;|&nbsp; Use code <span>AANYA10</span> for 10% off
      </div>
      <nav className={`navbar ${scrolled || !isHome ? 'solid' : 'transparent'}`} style={{ top: '32px' }}>
        <div className="nav-inner">
          <Link to="/" className="nav-logo">AANY<em>A</em></Link>
          <div className="nav-links">
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
            <Link to="/shop" className={`nav-link ${location.pathname.startsWith('/shop') ? 'active' : ''}`}>Shop</Link>
            <Link to="/shop/sarees" className="nav-link">Sarees</Link>
            <Link to="/shop/lehengas" className="nav-link">Lehengas</Link>
            <Link to="/shop/kurtas" className="nav-link">Kurtas</Link>
            <Link to="/shop/western" className="nav-link">Fusion</Link>
          </div>
          <div className="nav-actions">
            <button className="nav-icon" onClick={() => setSearchOpen(true)} title="Search">&#128269;</button>
            <button className="nav-icon" onClick={() => setIsOpen(true)} title="Cart">
              &#128722;
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </button>
            <button className="hamburger" onClick={() => setMobileOpen(true)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {searchOpen && (
        <div className="search-overlay" onClick={() => setSearchOpen(false)}>
          <form className="search-box" onClick={e => e.stopPropagation()} onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search for sarees, kurtas, lehengas..."
              autoFocus
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <button type="button" className="search-close" onClick={() => setSearchOpen(false)}>&#10005;</button>
          </form>
        </div>
      )}

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <button className="mobile-nav-close" onClick={() => setMobileOpen(false)}>&#10005;</button>
        <Link to="/" className="mobile-nav-link">Home</Link>
        <Link to="/shop" className="mobile-nav-link">Shop All</Link>
        <Link to="/shop/sarees" className="mobile-nav-link">Sarees</Link>
        <Link to="/shop/kurtas" className="mobile-nav-link">Kurta Sets</Link>
        <Link to="/shop/lehengas" className="mobile-nav-link">Lehengas</Link>
        <Link to="/shop/suits" className="mobile-nav-link">Salwar Suits</Link>
        <Link to="/shop/western" className="mobile-nav-link">Western Fusion</Link>
        <Link to="/shop/accessories" className="mobile-nav-link">Accessories</Link>
      </div>
    </>
  )
}
