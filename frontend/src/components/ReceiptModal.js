import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, X, Calendar, User, Mail, Package, ShoppingBag } from 'lucide-react';

function ReceiptModal({ receipt, onClose }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        transition={{ type: "spring", damping: 20, stiffness: 200 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full my-8 overflow-hidden flex flex-col max-h-[95vh]"
      >
        {/* Success Header */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-6 sm:py-8 text-center relative overflow-hidden flex-shrink-0">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
            className="mx-auto w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full flex items-center justify-center mb-3 sm:mb-4 shadow-lg"
          >
            <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-green-500" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl sm:text-3xl font-bold text-white mb-2"
          >
            Order Successful!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-green-50 text-base sm:text-lg"
          >
            {receipt.message}
          </motion.p>
          
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </motion.button>
        </div>

        <div className="overflow-y-auto flex-1">
          {/* Order Details */}
          <div className="p-4 sm:p-6 space-y-4 bg-gradient-to-r from-indigo-50 to-purple-50">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3">
                <Package className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 font-medium">Order Number</p>
                  <p className="font-bold text-gray-900">{receipt.orderNumber}</p>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3">
                <Calendar className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 font-medium">Order Date</p>
                  <p className="font-bold text-gray-900 text-sm">{formatDate(receipt.timestamp)}</p>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3">
                <User className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 font-medium">Customer Name</p>
                  <p className="font-bold text-gray-900">{receipt.customerName}</p>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3">
                <Mail className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 font-medium">Email</p>
                  <p className="font-bold text-gray-900 truncate text-sm">{receipt.customerEmail}</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Order Items */}
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <ShoppingBag className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-gray-900">Order Items</h3>
            </div>
            <div className="space-y-3">
              {receipt.items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                  className="flex justify-between items-center py-3 px-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl shadow-sm"
                >
                  <div>
                    <p className="font-semibold text-gray-900">{item.name}</p>
                    <p className="text-sm text-indigo-600">Quantity: {item.quantity}</p>
                  </div>
                  <span className="font-bold text-gray-900 text-lg">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Total */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-6 pt-4 border-t-2 border-indigo-200 flex justify-between items-center"
            >
              <span className="text-xl font-semibold text-gray-700">Total Amount:</span>
              <span className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                ₹{receipt.total.toFixed(2)}
              </span>
            </motion.div>

            {/* Confirmation Note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-6 p-4 bg-blue-50 rounded-xl border-2 border-blue-200"
            >
              <p className="text-sm text-blue-900 mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                A confirmation email has been sent to <span className="font-semibold">{receipt.customerEmail}</span>
              </p>
              <p className="text-sm text-blue-800 font-medium">
                Thank you for shopping with Vibe Commerce! 💜
              </p>
            </motion.div>
          </div>
        </div>

        {/* Footer Button - Always visible at bottom */}
        <div className="p-4 sm:p-6 bg-gray-50 border-t border-gray-200 flex-shrink-0">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="w-full px-6 py-3 sm:py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all text-base sm:text-lg"
          >
            Continue Shopping
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default ReceiptModal;
