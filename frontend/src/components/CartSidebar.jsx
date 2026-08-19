import { useCart } from '../context/CartContext'

export default function CartSidebar() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrice } = useCart()

  if (!isOpen) return null

  return (
    <>
      <div className="cart-overlay" onClick={() => setIsOpen(false)} />
      <div className="cart-sidebar">
        <div className="cart-header">
          <h3>Shopping Bag ({items.length})</h3>
          <button className="cart-close" onClick={() => setIsOpen(false)}>&#10005;</button>
        </div>
        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">&#128722;</div>
              <p>Your bag is empty</p>
              <p style={{ fontSize: '0.8rem', marginTop: '8px', color: '#999' }}>
                Add something beautiful to it!
              </p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.key} className="cart-item">
                <div className="cart-item-image">
                  <img src={item.product.image} alt={item.product.name} />
                </div>
                <div className="cart-item-details">
                  <div className="cart-item-name">{item.product.name}</div>
                  <div className="cart-item-meta">{item.size} &middot; {item.color}</div>
                  <div className="cart-item-bottom">
                    <div className="cart-qty">
                      <button onClick={() => updateQuantity(item.key, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.key, item.quantity + 1)}>+</button>
                    </div>
                    <div className="cart-item-price">&#8377;{(item.product.price * item.quantity).toLocaleString('en-IN')}</div>
                  </div>
                  <button className="cart-item-remove" onClick={() => removeItem(item.key)}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Subtotal</span>
              <span>&#8377;{totalPrice.toLocaleString('en-IN')}</span>
            </div>
            <button className="checkout-btn">PROCEED TO CHECKOUT</button>
            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#999', marginTop: '10px' }}>
              Free shipping on orders above &#8377;999
            </p>
          </div>
        )}
      </div>
    </>
  )
}
