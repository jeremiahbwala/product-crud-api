
/*
  Assignment 1:
  Product CRUD API using Express.js

  Features:
  1. Create a product
  2. Get a product by ID
  3. Get all products
  4. Update a product
  5. Delete a product

  Storage:
  Products are stored in an in-memory array.
*/

// Import the Express.js framework
const express = require('express');

// Create an Express application
const app = express();

// Define the server port
const PORT = 3000;

// Middleware to parse incoming JSON request bodies
app.use(express.json());


// ========================================
// IN-MEMORY STORAGE
// ========================================

// Array used to store products temporarily
let products = [];

// Variable used to generate unique product IDs
let nextId = 1;


// ========================================
// 1. CREATE PRODUCT
// HTTP Method: POST
// Endpoint: /api/products
// ========================================

app.post('/api/products', (req, res) => {
  // Extract product details from the request body
  const {
    name,
    price,
    description,
    category,
    stock
  } = req.body;

  // Validate required fields
  if (
    typeof name !== 'string' ||
    name.trim() === '' ||
    typeof price !== 'number' ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    return res.status(400).json({
      message: 'A valid name and non-negative numeric price are required'
    });
  }

  // Create a new product object
  const product = {
    id: nextId++,
    name: name.trim(),
    price,
    description: description || '',
    category: category || 'general',
    stock: stock ?? 0,
    createdAt: new Date().toISOString()
  };

  // Add the product to the in-memory array
  products.push(product);

  // Return the created product with HTTP status 201
  res.status(201).json(product);
});


// ========================================
// 2. GET ALL PRODUCTS
// HTTP Method: GET
// Endpoint: /api/products
// ========================================

app.get('/api/products', (req, res) => {
  // Return all products stored in the array
  res.status(200).json(products);
});


// ========================================
// 3. GET PRODUCT BY ID
// HTTP Method: GET
// Endpoint: /api/products/:id
// ========================================

app.get('/api/products/:id', (req, res) => {
  // Convert the product ID from the URL into a number
  const productId = Number(req.params.id);

  // Find the product with the matching ID
  const product = products.find(
    (product) => product.id === productId
  );

  // Check whether the product exists
  if (!product) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  // Return the requested product
  res.status(200).json(product);
});


// ========================================
// 4. UPDATE PRODUCT
// HTTP Method: PUT
// Endpoint: /api/products/:id
// ========================================

app.put('/api/products/:id', (req, res) => {
  // Convert the product ID from the URL into a number
  const productId = Number(req.params.id);

  // Find the product to be updated
  const product = products.find(
    (product) => product.id === productId
  );

  // Check whether the product exists
  if (!product) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  // Extract updated product details from the request body
  const {
    name,
    price,
    description,
    category,
    stock
  } = req.body;

  // Update only the fields provided in the request
  if (name !== undefined) {
    product.name = name;
  }

  if (price !== undefined) {
    product.price = price;
  }

  if (description !== undefined) {
    product.description = description;
  }

  if (category !== undefined) {
    product.category = category;
  }

  if (stock !== undefined) {
    product.stock = stock;
  }

  // Return the updated product
  res.status(200).json(product);
});


// ========================================
// 5. DELETE PRODUCT
// HTTP Method: DELETE
// Endpoint: /api/products/:id
// ========================================

app.delete('/api/products/:id', (req, res) => {
  // Convert the product ID from the URL into a number
  const productId = Number(req.params.id);

  // Find the index of the product in the array
  const productIndex = products.findIndex(
    (product) => product.id === productId
  );

  // Check whether the product exists
  if (productIndex === -1) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  // Remove the product from the array
  const deletedProduct = products.splice(productIndex, 1)[0];

  // Return a confirmation message and the deleted product
  res.status(200).json({
    message: 'Product deleted successfully',
    product: deletedProduct
  });
});


// ========================================
// HOME ROUTE
// HTTP Method: GET
// Endpoint: /
// ========================================

app.get('/', (req, res) => {
  // Display a message confirming that the API is running
  res.status(200).json({
    message: 'Product CRUD API is running'
  });
});


// ========================================
// START THE SERVER
// ========================================

// Start the Express server and listen on the defined port
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
