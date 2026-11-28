// controllers/productController.js

const Product = require("../models/productModel");
const Category = require("../models/Category");
const mongoose = require("mongoose");

// Add new product
const addProduct = async (req, res) => {
    const { name, description, price, category, imageUrl } = req.body;

    try {
        const product = new Product({
            name,
            description,
            price,
            category,
            imageUrl,
        });

        await product.save();
        res.status(201).json({ message: "Product added successfully", product });
    } catch (error) {
        res.status(500).json({ message: "Error adding product", error: error.message });
    }
};

// Update product
const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, description, price, category, imageUrl } = req.body;

    try {
        // Step 1: Find the category by its name
        const categoryData = await Category.findOne({ name: category });

        if (!categoryData) {
            return res.status(404).json({ message: "Category not found" });
        }

        // Step 2: Use the category ID in the product update
        const product = await Product.findByIdAndUpdate(
            id,
            {
                name,
                description,
                price,
                category: categoryData._id, // Use the fetched category ID
                imageUrl,
            },
            { new: true } // Return the updated product
        );

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Product updated successfully", product });
    } catch (error) {
        res.status(500).json({ message: "Error updating product", error: error.message });
    }
};


// Delete product
const deleteProduct = async (req, res) => {
    const { id } = req.params;

    try {
        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting product", error: error.message });
    }
};

// Get products with optional category filter and limit
const getProducts = async (req, res) => {
    const { category, limit } = req.query;
    const matchQuery = {};

    // Filter by category if provided
    if (category) {
        matchQuery["category"] = category;
    }

    try {
        const products = await Product.aggregate([
            // Match products based on category if provided
            { $match: matchQuery },

            // Join with the Category collection to get the category name
            {
                $lookup: {
                    from: "categories", // Name of the categories collection
                    localField: "category", // Field in the Product collection
                    foreignField: "_id", // Field in the Category collection
                    as: "categoryDetails", // Output array field
                },
            },

            // Unwind the categoryDetails array to convert it to an object
            { $unwind: "$categoryDetails" },

            // Select only the required fields
            {
                $project: {
                    name: 1,
                    price: 1,
                    description: 1,
                    imageUrl: 1,
                    category: "$categoryDetails.name", // Map category name
                },
            },

            // Limit the number of products returned
            { $limit: parseInt(limit) || 10 }, // Default limit is 10
        ]);

        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Error fetching products", error: error.message });
    }
};

const getProductById = async (req, res) => {
    const { id } = req.params;

    // Validate if the provided ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid product ID" });
    }

    try {
        const product = await Product.aggregate([
            // Match the product by its ID
            { $match: { _id: new mongoose.Types.ObjectId(id) } },

            // Join with the Category collection to get the category name
            {
                $lookup: {
                    from: "categories", // Name of the categories collection
                    localField: "category", // Field in the Product collection
                    foreignField: "_id", // Field in the Category collection
                    as: "categoryDetails", // Output array field
                },
            },

            // Unwind the categoryDetails array to convert it into an object
            { $unwind: "$categoryDetails" },

            // Select only the required fields
            {
                $project: {
                    name: 1,
                    price: 1,
                    description: 1,
                    imageUrl: 1,
                    category: "$categoryDetails.name", // Map category name
                },
            },
        ]);

        // Check if a product is found
        if (!product || product.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        // Send the product data
        res.json(product[0]); // Return the first (and only) element from the array
    } catch (error) {
        res.status(500).json({ message: "Error fetching product", error: error.message });
    }
};



module.exports = { addProduct, updateProduct, deleteProduct, getProducts, getProductById };
