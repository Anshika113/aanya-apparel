import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>AANY<em>A</em></h3>
          <p>
            Celebrating the rich textile heritage of India through thoughtfully curated collections.
            Every piece tells a story of craftsmanship, tradition, and modern elegance.
          </p>
          <div className="footer-social">
            <a href="#" title="Instagram">&#9673;</a>
            <a href="#" title="Facebook">f</a>
            <a href="#" title="Pinterest">P</a>
            <a href="#" title="YouTube">&#9654;</a>
          </div>
        </div>
        <div className="footer-col">
          <h4>Shop</h4>
          <Link to="/shop/sarees">Sarees</Link>
          <Link to="/shop/kurtas">Kurta Sets</Link>
          <Link to="/shop/lehengas">Lehengas</Link>
          <Link to="/shop/suits">Salwar Suits</Link>
          <Link to="/shop/western">Western Fusion</Link>
          <Link to="/shop/accessories">Accessories</Link>
        </div>
        <div className="footer-col">
          <h4>Help</h4>
          <a href="#">Track Order</a>
          <a href="#">Size Guide</a>
          <a href="#">Returns & Exchange</a>
          <a href="#">Shipping Policy</a>
          <a href="#">FAQ</a>
          <a href="#">Contact Us</a>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <a href="#">About Us</a>
          <a href="#">Our Artisans</a>
          <a href="#">Sustainability</a>
          <a href="#">Careers</a>
          <a href="#">Press</a>
          <a href="#">Blog</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-credit">
          &copy; 2026 AANYA. All rights reserved. &nbsp;|&nbsp; Design & Developed by{' '}
          <a href="tel:8604438328" title="Contact Anshika">Anshika</a>
        </div>
        <div className="footer-payments">
          <span className="payment-icon">VISA</span>
          <span className="payment-icon">MC</span>
          <span className="payment-icon">UPI</span>
          <span className="payment-icon">COD</span>
          <span className="payment-icon">EMI</span>
        </div>
      </div>
    </footer>
  )
}
