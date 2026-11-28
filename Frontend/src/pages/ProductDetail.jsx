import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const ProductDetail = () => {
  const { id: productId } = useParams(); // Product ID from URL params
  const [product, setProduct] = useState({});
  const [isAdmin, setIsAdmin] = useState(true); // Adjust based on your authentication logic
  const [isEditMode, setIsEditMode] = useState(false);
  const [updatedProduct, setUpdatedProduct] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    imageUrl: "",
  });
  const [quantity, setQuantity] = useState(1); // Default quantity for adding to cart
  const [categories, setCategories] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false); // State for mobile menu

  useEffect(() => {
    // Fetch product details
    axios
      .get(`http://localhost:5000/api/products/${productId}`)
      .then((response) => {
        setProduct(response.data);
        setUpdatedProduct({
          name: response.data.name,
          description: response.data.description,
          category: response.data.category,
          price: response.data.price,
          imageUrl: response.data.imageUrl,
        });
      })
      .catch((error) => {
        console.error("Error fetching product details:", error);
      });

    // Fetch categories for dropdown
    axios
      .get(`http://localhost:5000/api/categories`)
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
      });
  }, [productId]);

  const handleAddToCart = () => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const userId = userInfo?.id;

    if (!userId) {
      alert("User not logged in!");
      return;
    }

    // Add product to cart
    axios
      .post(`http://localhost:5000/api/cart/add`, {
        userId,
        productId,
        quantity,
      })
      .then((response) => {
        alert("Product added to cart successfully!");
        console.log(response.data);
      })
      .catch((error) => {
        console.error("Error adding product to cart:", error);
      });
  };

  const handleDelete = () => {
    axios
      .delete(`http://localhost:5000/api/products/${productId}`)
      .then(() => {
        window.location.href = "/";
      })
      .catch((error) => {
        console.error("Error deleting product:", error);
      });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:5000/api/products/${productId}`, updatedProduct)
      .then((response) => {
        setProduct(response.data);
        setIsEditMode(false); // Exit edit mode
      })
      .catch((error) => {
        console.error("Error updating product:", error);
      });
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

      <div className="container mx-auto p-6 space-y-8">
        {/* Product Details Section */}
        <div className="lg:flex lg:space-x-6">
          <div className="lg:w-1/2 mb-6 lg:mb-0">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-80 object-contain rounded-lg shadow-lg"
            />
          </div>

          <div className="lg:w-1/2">
            <p className="text-lg text-gray-700 mb-2">
              <strong>Name :</strong> {product.name}
            </p>
            <p className="text-lg text-gray-700 mb-2">
              <strong>Price :</strong> ₹{product.price}
            </p>
            <p className="text-lg text-gray-700 mb-2">
              <strong>Description :</strong> {product.description}
            </p>
            <p className="text-sm text-gray-500 mb-4">
              <strong>Category:</strong> {product.category}
            </p>

            {/* Add to Cart Section */}
            <div className="mt-4 flex items-center space-x-4">
              <label className="text-lg">Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="border p-2 w-20 rounded-md"
              />
              <button
                onClick={handleAddToCart}
                className="bg-green-500 text-white py-2 px-6 rounded-lg hover:bg-green-600"
              >
                Add to Cart
              </button>
            </div>

            {/* Edit and Delete buttons (only visible to admin) */}
            {isAdmin && (
              <div className="mt-6 flex space-x-4">
                <button
                  onClick={() => setIsEditMode(!isEditMode)}
                  className="bg-yellow-500 text-white py-2 px-6 rounded-lg hover:bg-yellow-600"
                >
                  {isEditMode ? "Cancel Edit" : "Edit Product"}
                </button>
                <button
                  onClick={handleDelete}
                  className="bg-red-500 text-white py-2 px-6 rounded-lg hover:bg-red-600"
                >
                  Delete Product
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Admin Edit Mode Form */}
        {isEditMode && isAdmin && (
          <div className="mt-8 p-6 border rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Edit Product</h2>
            <form onSubmit={handleUpdate}>
              <div className="mb-4">
                <label className="block mb-2">Product Name</label>
                <input
                  type="text"
                  value={updatedProduct.name}
                  onChange={(e) =>
                    setUpdatedProduct({
                      ...updatedProduct,
                      name: e.target.value,
                    })
                  }
                  className="border p-2 w-full rounded-md"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block mb-2">Description</label>
                <textarea
                  value={updatedProduct.description}
                  onChange={(e) =>
                    setUpdatedProduct({
                      ...updatedProduct,
                      description: e.target.value,
                    })
                  }
                  className="border p-2 w-full rounded-md"
                  required
                ></textarea>
              </div>
              <div className="mb-4">
                <label className="block mb-2">Category</label>
                <select
                  value={updatedProduct.category}
                  onChange={(e) =>
                    setUpdatedProduct({
                      ...updatedProduct,
                      category: e.target.value,
                    })
                  }
                  className="border p-2 w-full rounded-md"
                  required
                >
                  <option value="Port">Port</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block mb-2">Image URL</label>
                <input
                  type="text"
                  value={updatedProduct.imageUrl}
                  onChange={(e) =>
                    setUpdatedProduct({
                      ...updatedProduct,
                      imageUrl: e.target.value,
                    })
                  }
                  className="border p-2 w-full rounded-md"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block mb-2">Price</label>
                <input
                  type="number"
                  value={updatedProduct.price}
                  onChange={(e) =>
                    setUpdatedProduct({
                      ...updatedProduct,
                      price: e.target.value,
                    })
                  }
                  className="border p-2 w-full rounded-md"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-blue-500 text-white py-2 px-6 rounded-lg hover:bg-blue-600"
              >
                Update Product
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
};

export default ProductDetail;
