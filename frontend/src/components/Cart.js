import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, CreditCard } from 'lucide-react';

function Cart({ cart, onRemove, onUpdateQuantity, onCheckout, onClose }) {
  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity >= 1) {
      onUpdateQuantity(itemId, newQuantity);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white rounded-2xl shadow-2xl border-2 border-indigo-200 overflow-hidden h-full lg:h-auto max-h-[calc(100vh-100px)] lg:max-h-[calc(100vh-120px)] flex flex-col"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-4 sm:px-6 py-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2 text-white">
          <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
          <h2 className="text-lg sm:text-xl font-bold">Shopping Cart</h2>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="text-white hover:bg-white/20 p-2 rounded-full transition-colors"
        >
          <X className="w-5 h-5 sm:w-6 sm:h-6" />
        </motion.button>
      </div>
      
      {cart.items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-12 sm:py-16 px-6 flex-1"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ShoppingBag className="w-20 h-20 sm:w-24 sm:h-24 text-gray-300 mb-4" />
          </motion.div>
          <p className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">Your cart is empty</p>
          <p className="text-sm text-gray-500">Start adding some amazing products!</p>
        </motion.div>
      ) : (
        <>
          {/* Cart Items */}
          <div className="overflow-y-auto p-3 sm:p-4 space-y-3 flex-1">
            <AnimatePresence>
              {cart.items.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl p-3 sm:p-4 flex gap-3 sm:gap-4 shadow-lg border-2 border-indigo-100 hover:border-indigo-200 transition-colors"
                >
                  {/* Image */}
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg shadow-md flex-shrink-0 border-2 border-gray-100"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/80x80?text=Product';
                    }}
                  />
                  
                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base mb-1 line-clamp-2">{item.name}</h4>
                    <p className="text-indigo-600 font-bold text-base sm:text-lg mb-2">₹{item.price.toFixed(2)}</p>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                          className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center shadow-md text-indigo-700 hover:bg-indigo-200 transition-colors font-bold"
                        >
                          <Minus className="w-4 h-4" />
                        </motion.button>
                        <span className="w-10 text-center font-bold text-gray-900 text-lg">{item.quantity}</span>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                          className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center shadow-md text-indigo-700 hover:bg-indigo-200 transition-colors font-bold"
                        >
                          <Plus className="w-4 h-4" />
                        </motion.button>
                      </div>
                      <span className="text-sm sm:text-base font-bold text-gray-900 ml-auto">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Remove Button */}
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onRemove(item._id)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-all self-start flex-shrink-0"
                  >
                    <Trash2 className="w-5 h-5" />
                  </motion.button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          {/* Footer */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 px-4 sm:px-6 py-4 border-t-2 border-indigo-200 flex-shrink-0">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg sm:text-xl font-bold text-gray-800">Total:</span>
              <span className="text-2xl sm:text-3xl font-bold text-indigo-600">
                ₹{cart.total.toFixed(2)}
              </span>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onCheckout}
              className="w-full flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all text-base sm:text-lg"
            >
              <CreditCard className="w-5 h-5" />
              <span>Proceed to Checkout</span>
            </motion.button>
          </div>
        </>
      )}
    </motion.div>
  );
}

export default Cart;
