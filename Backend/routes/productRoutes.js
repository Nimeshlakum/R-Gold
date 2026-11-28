// routes/productRoutes.js

const express = require("express");
const router = express.Router();
const {
    addProduct,
    updateProduct,
    deleteProduct,
    getProducts,
    getProductById
} = require("../controllers/productController");

// Add new product
router.post("/", addProduct);

// Update product
router.put("/:id", updateProduct);

// Delete product
router.delete("/:id", deleteProduct);

// Get products (with optional category and limit)
router.get("/", getProducts);

router.get("/:id", getProductById);

module.exports = router;
