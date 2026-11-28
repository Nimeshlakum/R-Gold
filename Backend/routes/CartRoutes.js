const express = require("express");
const router = express.Router();
const {
    addToCart,
    getCartDetails,
    updateCartQuantity,
    removeFromCart,
} = require("../controllers/CartController");

router.post("/add", addToCart);
router.get("/:userId", getCartDetails);
router.put("/update", updateCartQuantity);
router.delete("/delete", removeFromCart);

module.exports = router;
