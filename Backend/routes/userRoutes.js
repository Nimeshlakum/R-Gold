const express = require('express')
const { body } = require("express-validator");
const {
    registerUser,
    loginUser,
    logoutUser,
} = require("../controllers/userController");

const router = express.Router();

router.post(
    "/register",
    [
        body("name", "Name is required").notEmpty(),
        body("email", "Please include a valid email").isEmail(),
        body("password", "Password must be at least 6 characters").isLength({ min: 6 }),
    ],
    registerUser
);

router.post(
    "/login",
    [
        body("email", "Please include a valid email").isEmail(),
        body("password", "Password is required").notEmpty(),
    ],
    loginUser
);

router.get("/logout", logoutUser);

module.exports = router;
