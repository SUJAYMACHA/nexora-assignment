# Vibe Commerce - Shopping Cart Application

A full-stack e-commerce shopping cart application built with React, Node.js/Express, and MongoDB.

## Features

- Browse products in a responsive grid layout
- Add products to shopping cart with quantity selection
- Update item quantities and remove items from cart
- Checkout process with customer information form
- Order receipt with timestamp
- MongoDB database persistence

## Tech Stack

**Frontend:**
- React 18.2
- Tailwind CSS for styling
- Framer Motion for animations
- Axios for API calls

**Backend:**
- Node.js with Express
- MongoDB with Mongoose
- CORS enabled
- RESTful API design

## API Endpoints

- `GET /api/products` - Fetch all products
- `POST /api/cart` - Add item to cart
- `GET /api/cart` - Get cart contents
- `DELETE /api/cart/:id` - Remove item from cart
- `POST /api/checkout` - Process checkout

## Installation & Setup

1. **Prerequisites**
   - Node.js (v14 or higher)
   - MongoDB running locally or MongoDB Atlas connection
   - npm or yarn

2. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd vibe-commerce
   ```

3. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Create .env file with:
   MONGODB_URI=mongodb://localhost:27017/vibe-commerce
   PORT=5000
   
   npm start
   ```

4. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start
   ```

5. **Access Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
- ✅ **Checkout Form** - Name and email validation
- ✅ **Receipt Modal** - Order confirmation with details and timestamp
- ✅ **Responsive Design** - Mobile, tablet, and desktop optimized
- ✅ **Error Handling** - User-friendly error messages

### Bonus Features Implemented
- ✅ MongoDB database with persistent storage
- ✅ Mock user system for cart management
- ✅ Comprehensive input validation
- ✅ Auto-seeding database with 10 products
- ✅ Order history tracking capability
- ✅ Professional UI/UX with animations

## 🛠️ Tech Stack

### Frontend
- **React** 18.2.0 - UI library
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with flexbox and grid
- **React Hooks** - State management (useState, useEffect)

### Backend
- **Node.js** - Runtime environment
- **Express.js** 4.18.2 - Web framework
- **MongoDB** with Mongoose 8.0.0 - Database and ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📁 Project Structure

```
nexora-assignment/
├── backend/
│   ├── models/
│   │   ├── Product.js      # Product schema
│   │   ├── Cart.js         # Cart schema with auto-total calculation
│   │   └── Order.js        # Order schema for checkout
│   ├── routes/
│   │   ├── products.js     # Product endpoints
│   │   ├── cart.js         # Cart management endpoints
│   │   └── checkout.js     # Checkout and order endpoints
│   ├── .env                # Environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js           # Express server setup
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── ProductGrid.js     # Product display component
    │   │   ├── ProductGrid.css
    │   │   ├── Cart.js             # Shopping cart component
    │   │   ├── Cart.css
    │   │   ├── CheckoutModal.js    # Checkout form modal
    │   │   ├── CheckoutModal.css
    │   │   ├── ReceiptModal.js     # Order confirmation modal
    │   │   └── ReceiptModal.css
    │   ├── App.js              # Main application component
    │   ├── App.css             # Main application styles
    │   ├── index.js            # React entry point
    │   └── index.css           # Global styles
    ├── package.json
    └── .gitignore
```

## 📦 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)

### Verify Installation
```powershell
node --version
npm --version
mongod --version
```

## 🚀 Installation & Setup

### 1. Clone the Repository
```powershell
cd C:\Users\admin\Documents\nexora-assignment
```

### 2. Start MongoDB
Open a **separate PowerShell window** and start MongoDB:

```powershell
# If MongoDB is installed as a service (it starts automatically)
# Otherwise, start MongoDB manually:
mongod

# Or if using MongoDB service:
net start MongoDB
```

### 3. Backend Setup

```powershell
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the backend server
npm start

# For development with auto-reload:
npm run dev
```

The backend server will start on **http://localhost:5000**

### 4. Frontend Setup

Open a **new PowerShell window**:

```powershell
# Navigate to frontend directory
cd C:\Users\admin\Documents\nexora-assignment\frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend will automatically open in your browser at **http://localhost:3000**

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Get All Products
```http
GET /api/products
```
**Response:**
```json
[
  {
    "_id": "...",
    "name": "Wireless Headphones",
    "price": 79.99,
    "description": "Premium noise-cancelling wireless headphones",
    "image": "https://...",
    "category": "Electronics"
  }
]
```

#### 2. Add Item to Cart
```http
POST /api/cart
Content-Type: application/json

{
  "productId": "product_id_here",
  "quantity": 1
}
```

#### 3. Get Cart
```http
GET /api/cart
```
**Response:**
```json
{
  "userId": "guest-user",
  "items": [
    {
      "_id": "...",
      "productId": "...",
      "name": "Product Name",
      "price": 79.99,
      "quantity": 2,
      "image": "..."
    }
  ],
  "total": 159.98
}
```

#### 4. Update Cart Item
```http
PUT /api/cart/:itemId
Content-Type: application/json

{
  "quantity": 3
}
```

#### 5. Remove Item from Cart
```http
DELETE /api/cart/:itemId
```

#### 6. Checkout
```http
POST /api/checkout
Content-Type: application/json

{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "cartItems": [...]
}
```
**Response:**
```json
{
  "orderId": "...",
  "orderNumber": "ORD-1730073600000",
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "items": [...],
  "total": 159.98,
  "timestamp": "2025-10-28T12:00:00.000Z",
  "status": "completed",
  "message": "Order placed successfully!"
}
```

## 🏗️ Architecture

### Data Flow
```
User Interaction
      ↓
React Components (Frontend)
      ↓
Axios HTTP Requests
      ↓
Express Routes (Backend)
      ↓
Mongoose Models
      ↓
MongoDB Database
```

### Key Design Decisions

1. **Mock User System**: Uses a single "guest-user" ID for cart persistence, easily extendable to multi-user authentication

2. **Auto-Seeding**: Database automatically populates with 10 products on first GET request to /api/products

3. **Cart Total Calculation**: Implemented as a Mongoose pre-save hook for data consistency

4. **Component Architecture**: Modular React components with clear separation of concerns

5. **Error Handling**: Comprehensive try-catch blocks with user-friendly error messages

6. **Responsive Design**: Mobile-first approach using CSS Grid and Flexbox

## 📸 Screenshots

### Desktop View - Product Grid
![Product Grid](https://via.placeholder.com/800x450?text=Product+Grid+Screenshot)

### Cart View
![Shopping Cart](https://via.placeholder.com/800x450?text=Shopping+Cart+Screenshot)

### Checkout Modal
![Checkout Form](https://via.placeholder.com/800x450?text=Checkout+Modal+Screenshot)

### Receipt Modal
![Order Receipt](https://via.placeholder.com/800x450?text=Receipt+Modal+Screenshot)

### Mobile Responsive View
![Mobile View](https://via.placeholder.com/400x600?text=Mobile+Responsive+View)

## 🎯 How to Use

1. **Browse Products**: View the product grid on the home page
2. **Add to Cart**: Click "Add to Cart" on any product
3. **View Cart**: Click the cart button in the header to see your items
4. **Update Quantity**: Use +/- buttons to adjust quantities
5. **Remove Items**: Click the trash icon to remove items
6. **Checkout**: Click "Proceed to Checkout" button
7. **Enter Details**: Fill in your name and email
8. **Place Order**: Submit the form to see your receipt
9. **Continue Shopping**: Close the receipt to browse more products

## 🔧 Configuration

### Environment Variables (Backend)
Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vibe-commerce
NODE_ENV=development
```

### Database Connection
The application automatically connects to MongoDB on startup. If MongoDB is not running, you'll see a connection error in the console.

## 🧪 Testing the Application

### Test Scenarios

1. **Add Multiple Products to Cart**
   - Add different products
   - Verify cart count updates
   - Check total calculation

2. **Update Quantities**
   - Increase/decrease quantities
   - Verify subtotals update correctly

3. **Remove Items**
   - Remove individual items
   - Verify cart updates

4. **Form Validation**
   - Try submitting without name
   - Try submitting with invalid email
   - Verify error messages appear

5. **Complete Checkout**
   - Fill form correctly
   - Submit order
   - Verify receipt details
   - Check cart is cleared

## 🚀 Future Enhancements

- [ ] User authentication with JWT
- [ ] Product search and filtering
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Order history page
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Admin panel for product management
- [ ] Real-time inventory tracking
- [ ] Email notifications
- [ ] Integration with Fake Store API for dynamic products

## 🐛 Troubleshooting

### MongoDB Connection Issues
```powershell
# Check if MongoDB is running
tasklist | findstr mongod

# Start MongoDB service
net start MongoDB
```

### Port Already in Use
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Module Not Found Errors
```powershell
# Clean install dependencies
rm -r node_modules
rm package-lock.json
npm install
```

## 📝 Assignment Requirements Checklist

- ✅ Backend APIs
  - ✅ GET /api/products (10 mock items)
  - ✅ POST /api/cart (add with quantity)
  - ✅ DELETE /api/cart/:id (remove item)
  - ✅ GET /api/cart (with total)
  - ✅ POST /api/checkout (mock receipt)
  
- ✅ Frontend Features
  - ✅ Product grid with "Add to Cart"
  - ✅ Cart view with items/quantity/total
  - ✅ Remove/update buttons
  - ✅ Checkout form (name/email)
  - ✅ Receipt modal
  - ✅ Responsive design

- ✅ Bonus Features
  - ✅ MongoDB persistence
  - ✅ Error handling
  - ✅ Mock user system
  - ✅ Input validation

## 👨‍💻 Developer Information

**Project**: Vibe Commerce Shopping Cart  
**Assignment**: Nexora Full Stack Internship  
**Submission Date**: October 28, 2025  
**Technologies**: React, Node.js, Express, MongoDB

## 📄 License

This project is created for educational purposes as part of an internship assignment.

---

### 🎥 Demo Video
[Link to demo video will be added here]

### 📧 Contact
For any questions or issues, please reach out through the application portal.

---

**Note**: This application uses mock data and a simplified user system for demonstration purposes. In a production environment, proper authentication, security measures, and payment processing would be implemented.
