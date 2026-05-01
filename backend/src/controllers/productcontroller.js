const Product = require("../models/product");

// Get all products
exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// Add product (admin)
exports.createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
};