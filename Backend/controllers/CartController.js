const Cart = require("../models/CartModel");
const mongoose = require("mongoose");

const addToCart = async (req, res) => {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId || !quantity || quantity <= 0) {
        return res.status(400).json({ message: "Invalid input" });
    }

    try {
        let cartItem = await Cart.findOne({ userId, productId });

        if (cartItem) {
            cartItem.quantity += quantity;
            await cartItem.save();
        } else {
            cartItem = new Cart({ userId, productId, quantity });
            await cartItem.save();
        }

        res.json({ message: "Product added to cart successfully", cartItem });
    } catch (error) {
        res.status(500).json({ message: "Error adding to cart", error: error.message });
    }
};

const getCartDetails = async (req, res) => {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
        return res.status(400).json({ message: "Invalid user ID" });
    }

    try {
        const cartDetails = await Cart.aggregate([
            { $match: { userId: new mongoose.Types.ObjectId(userId) } },
            {
                $lookup: {
                    from: "products",
                    localField: "productId",
                    foreignField: "_id",
                    as: "productDetails",
                },
            },
            { $unwind: "$productDetails" },
            {
                $project: {
                    _id: 1,
                    quantity: 1,
                    "productDetails.name": 1,
                    "productDetails.price": 1,
                    "productDetails.imageUrl": 1,
                    "productDetails._id": 1,
                },
            },
        ]);

        res.json(cartDetails);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving cart details", error: error.message });
    }
};

const updateCartQuantity = async (req, res) => {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId || quantity < 0) {
        return res.status(400).json({ message: "Invalid input" });
    }

    try {
        const cartItem = await Cart.findOneAndUpdate(
            { userId, productId },
            { $set: { quantity } },
            { new: true }
        );

        if (!cartItem) {
            return res.status(404).json({ message: "Cart item not found" });
        }

        res.json({ message: "Cart quantity updated successfully", cartItem });
    } catch (error) {
        res.status(500).json({ message: "Error updating cart quantity", error: error.message });
    }
};

const removeFromCart = async (req, res) => {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
        return res.status(400).json({ message: "Invalid input" });
    }

    try {
        const cartItem = await Cart.findOneAndDelete({ userId, productId });

        if (!cartItem) {
            return res.status(404).json({ message: "Cart item not found" });
        }

        res.json({ message: "Product removed from cart successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error removing product from cart", error: error.message });
    }
};

module.exports = { addToCart, getCartDetails, updateCartQuantity, removeFromCart };
