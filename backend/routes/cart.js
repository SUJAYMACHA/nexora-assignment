const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');

const USER_ID = 'guest-user'; // Mock user ID

// GET /api/cart - Get cart with total
router.get('/', async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: USER_ID });
    
    if (!cart) {
      cart = new Cart({ userId: USER_ID, items: [], total: 0 });
      await cart.save();
    }
    
    res.json(cart);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to fetch cart',
      message: error.message 
    });
  }
});

// POST /api/cart - Add item to cart
router.post('/', async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    
    if (!productId) {
      return res.status(400).json({ error: 'Product ID is required' });
    }
    
    const qty = quantity || 1;
    
    if (qty < 1) {
      return res.status(400).json({ error: 'Quantity must be at least 1' });
    }
    
    // Fetch product details
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    // Find or create cart
    let cart = await Cart.findOne({ userId: USER_ID });
    if (!cart) {
      cart = new Cart({ userId: USER_ID, items: [] });
    }
    
    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );
    
    if (existingItemIndex > -1) {
      // Update quantity if item exists
      cart.items[existingItemIndex].quantity += qty;
    } else {
      // Add new item to cart
      cart.items.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: qty,
        image: product.image
      });
    }
    
    await cart.save();
    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to add item to cart',
      message: error.message 
    });
  }
});

// PUT /api/cart/:id - Update cart item quantity
router.put('/:id', async (req, res) => {
  try {
    const { quantity } = req.body;
    
    if (!quantity || quantity < 1) {
      return res.status(400).json({ error: 'Valid quantity is required' });
    }
    
    const cart = await Cart.findOne({ userId: USER_ID });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    const item = cart.items.id(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }
    
    item.quantity = quantity;
    await cart.save();
    
    res.json(cart);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to update cart item',
      message: error.message 
    });
  }
});

// DELETE /api/cart/:id - Remove item from cart
router.delete('/:id', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: USER_ID });
    
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    // Remove item using MongoDB subdocument id
    const itemIndex = cart.items.findIndex(
      item => item._id.toString() === req.params.id
    );
    
    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }
    
    cart.items.splice(itemIndex, 1);
    await cart.save();
    
    res.json(cart);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to remove item from cart',
      message: error.message 
    });
  }
});

// DELETE /api/cart - Clear entire cart
router.delete('/', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: USER_ID });
    
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    cart.items = [];
    cart.total = 0;
    await cart.save();
    
    res.json(cart);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to clear cart',
      message: error.message 
    });
  }
});

module.exports = router;
