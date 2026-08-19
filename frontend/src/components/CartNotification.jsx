import { useCart } from '../context/CartContext'

export default function CartNotification() {
  const { notification } = useCart()
  if (!notification) return null

  return (
    <div className="cart-notification">
      <img src={notification.image} alt="" />
      <div className="cart-notification-text">
        <strong>&#10003; Added to bag</strong>
        {notification.name}
      </div>
    </div>
  )
}
