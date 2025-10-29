const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Order = require('../models/Order');

const USER_ID = 'guest-user'; // Mock user ID

// POST /api/checkout - Process checkout
router.post('/', async (req, res) => {
  try {
    const { customerName, customerEmail, cartItems } = req.body;
    
    // Validation
    if (!customerName || !customerEmail) {
      return res.status(400).json({ 
        error: 'Customer name and email are required' 
      });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerEmail)) {
      return res.status(400).json({ 
        error: 'Invalid email format' 
      });
    }
    
    // Get cart
    const cart = await Cart.findOne({ userId: USER_ID });
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ 
        error: 'Cart is empty' 
      });
    }
    
    // Create order
    const order = new Order({
      userId: USER_ID,
      customerName,
      customerEmail,
      items: cart.items.map(item => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total: cart.total,
      orderDate: new Date(),
      status: 'completed'
    });
    
    await order.save();
    
    // Clear cart after successful checkout
    cart.items = [];
    cart.total = 0;
    await cart.save();
    
    // Return mock receipt
    const receipt = {
      orderId: order._id,
      orderNumber: `ORD-${Date.now()}`,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      items: order.items,
      total: order.total,
      timestamp: order.orderDate,
      status: order.status,
      message: 'Order placed successfully!'
    };
    
    res.status(201).json(receipt);
  } catch (error) {
    res.status(500).json({ 
      error: 'Checkout failed',
      message: error.message 
    });
  }
});

// GET /api/checkout/orders - Get all orders (bonus feature)
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find({ userId: USER_ID })
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to fetch orders',
      message: error.message 
    });
  }
});

// GET /api/checkout/orders/:id - Get single order
router.get('/orders/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to fetch order',
      message: error.message 
    });
  }
});

module.exports = router;
