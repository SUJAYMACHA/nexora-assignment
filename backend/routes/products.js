const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  try {
    let products = await Product.find();
    
    if (products.length === 0) {
      const mockProducts = [
        {
          name: 'Wireless Headphones',
          price: 6499,
          description: 'Premium wireless headphones with noise cancellation',
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
          category: 'Electronics'
        },
        {
          name: 'Smart Watch',
          price: 16499,
          description: 'Fitness smartwatch with heart rate monitor',
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
          category: 'Electronics'
        },
        {
          name: 'Laptop Backpack',
          price: 3999,
          description: 'Water-resistant backpack with laptop compartment',
          image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
          category: 'Accessories'
        },
        {
          name: 'Bluetooth Speaker',
          price: 4899,
          description: 'Portable waterproof speaker',
          image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
          category: 'Electronics'
        },
        {
          name: 'USB-C Hub',
          price: 3299,
          description: '7-in-1 USB-C hub with HDMI and USB ports',
          image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
          category: 'Accessories'
        },
        {
          name: 'Wireless Mouse',
          price: 2499,
          description: 'Ergonomic wireless mouse',
          image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
          category: 'Accessories'
        },
        {
          name: 'Phone Stand',
          price: 1599,
          description: 'Adjustable aluminum phone stand',
          image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500',
          category: 'Accessories'
        },
        {
          name: 'LED Desk Lamp',
          price: 2899,
          description: 'Smart LED lamp with adjustable brightness',
          image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
          category: 'Home'
        },
        {
          name: 'Mechanical Keyboard',
          price: 7299,
          description: 'RGB mechanical keyboard',
          image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500',
          category: 'Electronics'
        },
        {
          name: 'Webcam HD',
          price: 5799,
          description: '1080p HD webcam with microphone',
          image: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=500',
          category: 'Electronics'
        }
      ];
      
      products = await Product.insertMany(mockProducts);
      console.log('Database seeded with mock products');
    }
    
    res.json(products);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to fetch products',
      message: error.message 
    });
  }
});

// GET /api/products/:id - Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to fetch product',
      message: error.message 
    });
  }
});

module.exports = router;
