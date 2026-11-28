// controllers/categoryController.js

const Category = require("../models/Category");
const User = require("../models/userModel"); // Assuming you have a User model for checking admin role

// Middleware to check if the user is an admin
const checkAdmin = async (req, res, next) => {
    const userId = req.user.id; // Assume user ID is set in req.user by auth middleware
    const user = await User.findById(userId);

    if (user && user.role === "admin") {
        next();
    } else {
        return res.status(403).json({ message: "Permission denied. Admin only." });
    }
};

// Create new category (admin only)
const createCategory = async (req, res) => {
    const { name, description } = req.body;

    try {
        const existingCategory = await Category.findOne({ name });
        if (existingCategory) {
            return res.status(400).json({ message: "Category already exists." });
        }

        const category = new Category({ name, description });
        await category.save();

        res.status(201).json({ message: "Category created successfully", category });
    } catch (error) {
        res.status(500).json({ message: "Error creating category", error: error.message });
    }
};

// Update category (admin only)
const updateCategory = async (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;

    try {
        const category = await Category.findByIdAndUpdate(
            id,
            { name, description },
            { new: true }
        );

        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        res.json({ message: "Category updated successfully", category });
    } catch (error) {
        res.status(500).json({ message: "Error updating category", error: error.message });
    }
};

// Delete category (admin only)
const deleteCategory = async (req, res) => {
    const { id } = req.params;

    try {
        const category = await Category.findByIdAndDelete(id);

        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        res.json({ message: "Category deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting category", error: error.message });
    }
};

// Get all categories
const getCategories = async (req, res) => {
    try {
        const categories = await Category.find();
        res.json({ categories });
    } catch (error) {
        res.status(500).json({ message: "Error fetching categories", error: error.message });
    }
};

module.exports = { createCategory, updateCategory, deleteCategory, getCategories, checkAdmin };
