import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, AlertCircle } from 'lucide-react';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import CheckoutModal from './components/CheckoutModal';
import ReceiptModal from './components/ReceiptModal';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/products');
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load products. Please try again.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCart = async () => {
    try {
      const response = await axios.get('/api/cart');
      setCart(response.data);
    } catch (err) {
      console.error('Error fetching cart:', err);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      const response = await axios.post('/api/cart', { 
        productId, 
        quantity 
      });
      setCart(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to add item to cart');
      console.error('Error adding to cart:', err);
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const response = await axios.delete(`/api/cart/${itemId}`);
      setCart(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to remove item from cart');
      console.error('Error removing from cart:', err);
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      const response = await axios.put(`/api/cart/${itemId}`, { quantity });
      setCart(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to update cart item');
      console.error('Error updating cart item:', err);
    }
  };

  const handleCheckout = async (customerInfo) => {
    try {
      const response = await axios.post('/api/checkout', {
        ...customerInfo,
        cartItems: cart.items
      });
      setReceipt(response.data);
      setShowCheckout(false);
      setShowCart(false);
      await fetchCart(); // Refresh cart after checkout
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Checkout failed');
      console.error('Error during checkout:', err);
    }
  };

  const cartItemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-40 backdrop-blur-md bg-white/70 border-b border-indigo-100 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <ShoppingCart className="w-8 h-8 text-indigo-600" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Vibe Commerce
              </h1>
            </motion.div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCart(!showCart)}
              className="relative flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden sm:inline">Cart</span>
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-indigo-900 text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-md">
                {cartItemCount}
              </span>
              {cart.total > 0 && (
                <span className="hidden md:inline ml-1 font-bold">
                  ₹{cart.total.toFixed(2)}
                </span>
              )}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Error Banner */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4"
          >
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 shadow-xl flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <p className="text-red-800 font-medium flex-1">{error}</p>
              <button
                onClick={() => setError(null)}
                className="text-red-600 hover:text-red-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Products Section */}
          <div className={`flex-1 transition-all duration-300 ${showCart ? 'lg:pr-4' : ''}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-3xl font-bold text-gray-900">Products</h2>
              </div>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full"
                  />
                  <p className="mt-4 text-gray-600 font-medium">Loading amazing products...</p>
                </div>
              ) : (
                <ProductGrid 
                  products={products} 
                  onAddToCart={addToCart}
                />
              )}
            </motion.div>
          </div>

          {/* Cart Sidebar - Fixed overlay on mobile, sidebar on desktop */}
          <AnimatePresence>
            {showCart && (
              <>
                {/* Mobile/Tablet Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowCart(false)}
                  className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                />
                
                {/* Cart Container */}
                <motion.div
                  initial={{ opacity: 0, x: 300 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 300 }}
                  transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  className="fixed right-0 top-0 bottom-0 w-full sm:w-96 z-50 p-4 lg:relative lg:w-96 lg:sticky lg:top-24 lg:p-0 lg:z-auto"
                >
                  <Cart 
                    cart={cart}
                    onRemove={removeFromCart}
                    onUpdateQuantity={updateCartItem}
                    onCheckout={() => setShowCheckout(true)}
                    onClose={() => setShowCart(false)}
                  />
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Modals */}
      {showCheckout && (
        <CheckoutModal 
          cart={cart}
          onSubmit={handleCheckout}
          onClose={() => setShowCheckout(false)}
        />
      )}

      {receipt && (
        <ReceiptModal 
          receipt={receipt}
          onClose={() => setReceipt(null)}
        />
      )}

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-20 py-8 border-t border-indigo-100 bg-white/50 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-600 font-medium">
            &copy; 2025 Vibe Commerce. Crafted with 💜 for the modern shopper.
          </p>
        </div>
      </motion.footer>
    </div>
  );
}

export default App;
