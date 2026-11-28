// routes/categoryRoutes.js

const express = require("express");
const router = express.Router();
const {
    createCategory,
    updateCategory,
    deleteCategory,
    getCategories,
    checkAdmin
} = require("../controllers/categoryController");

// Get all categories
router.get("/", getCategories);

// Admin routes
router.post("/", checkAdmin, createCategory);  // Create category (admin only)
router.put("/:id", checkAdmin, updateCategory); // Update category (admin only)
router.delete("/:id", checkAdmin, deleteCategory); // Delete category (admin only)

module.exports = router;
