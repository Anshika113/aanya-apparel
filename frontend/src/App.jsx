import { Routes, Route, useLocation } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartSidebar from './components/CartSidebar'
import CartNotification from './components/CartNotification'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import ScrollToTop from './components/ScrollToTop'
import BackToTop from './components/BackToTop'

export default function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <Navbar />
      <CartNotification />
      <CartSidebar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:category" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </CartProvider>
  )
}
