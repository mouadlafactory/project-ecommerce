import Product from "../models/products.js";

export const createProduct = async (req, res) => {
  try {
    const product = await Product.create({ ...req.body });
    res.status(201).json({ message: "Product created successfully", product });
  } catch (error) {
    res.status(500).json({ message: "Failed to create product", error: error.message });
  }
};


export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json({ message: "Products fetched successfully", products });
  } catch (error) {
    res.status(500).json({ message: "Failed to get products", error: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.productId;
    await Product.findByIdAndDelete(productId);
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete product", error: error.message });
  }
};


export const getProductById = async (req, res) => {
  try {
    const productId = req.params.productId;
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product fetched successfully", product });
  } catch (error) {
    res.status(500).json({ message: "Failed to get product", error: error.message });
  }
};