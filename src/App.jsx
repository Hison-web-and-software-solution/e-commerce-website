import { AnimatePresence, motion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import AnnouncementBar from './components/AnnouncementBar.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import QuickViewModal from './components/QuickViewModal.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import SearchOverlay from './components/SearchOverlay.jsx';
import Toasts from './components/Toasts.jsx';
import About from './pages/About.jsx';
import Account from './pages/Account.jsx';
import Cart from './pages/Cart.jsx';
import Categories from './pages/Categories.jsx';
import Checkout from './pages/Checkout.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import NotFound from './pages/NotFound.jsx';
import OrderTracking from './pages/OrderTracking.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Register from './pages/Register.jsx';
import Shop from './pages/Shop.jsx';
import Wishlist from './pages/Wishlist.jsx';

function Page({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.28 }}
    >
      {children}
    </motion.main>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/shop" element={<Page><Shop /></Page>} />
          <Route path="/shop/:slug" element={<Page><ProductDetails /></Page>} />
          <Route path="/categories" element={<Page><Categories /></Page>} />
          <Route path="/cart" element={<Page><Cart /></Page>} />
          <Route path="/wishlist" element={<Page><Wishlist /></Page>} />
          <Route path="/checkout" element={<Page><Checkout /></Page>} />
          <Route path="/login" element={<Page><Login /></Page>} />
          <Route path="/register" element={<Page><Register /></Page>} />
          <Route path="/account" element={<Page><Account /></Page>} />
          <Route path="/track-order" element={<Page><OrderTracking /></Page>} />
          <Route path="/about" element={<Page><About /></Page>} />
          <Route path="/contact" element={<Page><Contact /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <SearchOverlay />
      <QuickViewModal />
      <CartDrawer />
      <Toasts />
    </>
  );
}
