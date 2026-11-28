import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const [searchUserId, setSearchUserId] = useState("");
  const [userInfo, setUserInfo] = useState(null);
  const [error, setError] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false); // State for mobile menu

  // Check admin status and fetch initial cart on component mount
  useEffect(() => {
    const storedUserInfo = JSON.parse(localStorage.getItem("userInfo"));

    if (storedUserInfo) {
      setUserInfo(storedUserInfo);
      setIsAdmin(storedUserInfo.role === "admin");
      fetchCartItems(storedUserInfo.id);
    }
  }, []);

  // Fetch cart items for a specific user
  const fetchCartItems = async (userId) => {
    try {
      setError(null);
      const response = await axios.get(
        `http://localhost:5000/api/cart/${userId}`
      );

      const cartItems = response.data || []; // Ensure it's an array
      setCartItems(cartItems);

      // Calculate total price
      calculateTotalPrice(cartItems);
    } catch (error) {
      console.error("Error fetching cart items:", error);
      setError("Failed to fetch cart items. Please try again.");
    }
  };

  // Calculate total price of items in the cart
  const calculateTotalPrice = (items) => {
    if (!Array.isArray(items)) {
      console.error("Expected an array of items", items);
      return;
    }

    const total = items.reduce(
      (acc, item) => acc + item.productDetails.price * item.quantity,
      0
    );
    setTotalPrice(total);
  };

  // Handle quantity change for a product in the cart
  const handleQuantityChange = async (productId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await axios.put(`http://localhost:5000/api/cart/update`, {
        userId: userInfo.id,
        productId,
        quantity: newQuantity,
      });

      // Update cartItems state with the new quantity
      const updatedItems = cartItems.map((item) =>
        item.productDetails._id === productId
          ? { ...item, quantity: newQuantity }
          : item
      );
      setCartItems(updatedItems);

      // Recalculate total price
      calculateTotalPrice(updatedItems);
    } catch (error) {
      console.error("Error updating cart item:", error);
    }
  };

  // Handle deleting an item from the cart
  const handleDeleteItem = async (productId) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/delete`, {
        data: { userId: userInfo.id, productId },
      });

      // Remove the deleted item from the cartItems state
      const updatedItems = cartItems.filter(
        (item) => item.productDetails._id !== productId
      );
      setCartItems(updatedItems);

      // Recalculate total price
      calculateTotalPrice(updatedItems);
    } catch (error) {
      console.error("Error deleting cart item:", error);
    }
  };

  // Handle admin search for user cart
  const handleAdminSearch = () => {
    if (isAdmin && searchUserId) {
      fetchCartItems(searchUserId);
    }
  };

  // Handle redirection to home page when cart is empty
  const handleRedirectToHome = () => {
    window.location.href = "/";
  };

  return (
    <>
      <div className="container mx-auto p-6 ">
        <header className="mb-6 bg-gray-100 p-4 rounded shadow">
          {/* Logo and Toggle Button */}
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold text-blue-600">
              R Gold Plus
            </Link>

            {/* Mobile Toggle Button */}
            <button
              className="sm:hidden text-gray-700 hover:text-blue-500"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>
          </div>

          {/* Dropdown Navigation (Mobile) */}
          {menuOpen && (
            <div className="sm:hidden mt-4 bg-white rounded shadow-md p-4">
              <nav className="flex flex-col gap-2">
                <Link
                  to="/"
                  className="text-gray-700 hover:text-blue-500"
                  onClick={() => setMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/cart"
                  className="text-gray-700 hover:text-blue-500"
                  onClick={() => setMenuOpen(false)}
                >
                  Cart
                </Link>
                <Link
                  to="/about"
                  className="text-gray-700 hover:text-blue-500"
                  onClick={() => setMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="text-gray-700 hover:text-blue-500"
                  onClick={() => setMenuOpen(false)}
                >
                  Contact
                </Link>
              </nav>
            </div>
          )}

          {/* Navigation Links (Desktop) */}
          <nav className="hidden sm:flex items-center gap-4 mt-4">
            <Link to="/" className="text-gray-700 hover:text-blue-500">
              Home
            </Link>
            <Link to="/cart" className="text-gray-700 hover:text-blue-500">
              Cart
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-500">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-500">
              Contact
            </Link>
          </nav>
        </header>
      </div>

      <div className="container mx-auto p-6">
        {isAdmin && (
          <div className="mb-4 flex items-center space-x-2">
            <input
              type="text"
              placeholder="Enter User ID to search cart"
              value={searchUserId}
              onChange={(e) => setSearchUserId(e.target.value)}
              className="border px-2 py-1 flex-grow"
            />
            <button
              onClick={handleAdminSearch}
              className="bg-blue-500 text-white py-1 px-3 rounded"
            >
              Search Cart
            </button>
          </div>
        )}

        <h1 className="text-5xl font-bold mb-4 text-center">
          {isAdmin && searchUserId
            ? `Cart for User ID: ${searchUserId}`
            : "Your Cart"}
        </h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="flex justify-center items-center flex-col p-6 mt-10">
            <img
              src="/empty_cart.png" // Placeholder for empty cart image
              alt="Empty Cart"
              className="w-48 h-48 object-contain mb-4" // Fixed image size
            />
            <p className="text-lg font-semibold text-gray-700 mb-4">
              Your cart is empty.
            </p>
            <button
              onClick={handleRedirectToHome}
              className="bg-blue-500 text-white py-2 px-6 rounded"
            >
              Go to Home Page
            </button>
          </div>
        ) : (
          <div>
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2">Product</th>
                  <th className="border border-gray-300 px-4 py-2">Price</th>
                  <th className="border border-gray-300 px-4 py-2">Quantity</th>
                  <th className="border border-gray-300 px-4 py-2">Total</th>
                  <th className="border border-gray-300 px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.productDetails._id} className="text-center">
                    <td className="border border-gray-300 px-4 py-2">
                      <div className="flex items-center space-x-4">
                        <img
                          src={item.productDetails.imageUrl}
                          alt={item.productDetails.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <span>{item.productDetails.name}</span>
                      </div>
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      ₹{item.productDetails.price}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          handleQuantityChange(
                            item.productDetails._id,
                            parseInt(e.target.value)
                          )
                        }
                        className="border px-2 py-1 w-20"
                      />
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      ₹{item.productDetails.price * item.quantity}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      <button
                        onClick={() =>
                          handleDeleteItem(item.productDetails._id)
                        }
                        className="bg-red-500 text-white py-1 px-3 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-6 text-right">
              <h2 className="text-xl font-bold">Total Price: ₹{totalPrice}</h2>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
