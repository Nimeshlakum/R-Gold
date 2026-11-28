import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [menuOpen, setMenuOpen] = useState(false); // Toggle state for mobile menu
  const [isAdmin, setIsAdmin] = useState(false); // Simulate admin status
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    imageUrl: "",
  });

  useEffect(() => {
    // Fetch products
    if (localStorage.getItem("userInfo")) {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      setIsAdmin(userInfo.role === "admin");
    }
    axios
      .get("http://localhost:5000/api/products")
      .then((response) => setProducts(response.data))
      .catch((error) => console.error("Error fetching products:", error));

    // Fetch categories
    axios
      .get("http://localhost:5000/api/categories")
      .then((response) => setCategories(response.data.categories))
      .catch((error) => console.error("Error fetching categories:", error));
  }, []);

  const handleAddProduct = () => {
    if (
      !newProduct.name ||
      !newProduct.price ||
      !newProduct.description ||
      !newProduct.category ||
      !newProduct.imageUrl
    ) {
      alert("Please fill in all fields.");
      return;
    }

    axios
      .post("http://localhost:5000/api/products", newProduct)
      .then((response) => {
        alert("Product added successfully!");
        setProducts((prev) => [...prev, response.data]);
        setNewProduct({
          name: "",
          price: "",
          description: "",
          category: "",
          imageUrl: "",
        });
      })
      .catch((error) => {
        console.error("Error adding product:", error);
        alert("Failed to add product.");
      });
  };

  // Filter products by search term and category
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "" || product.category === selectedCategory;
    const matchesSearch =
      searchTerm === "" ||
      product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container mx-auto p-6">
      {/* Navigation Bar */}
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

        {/* Category and Search Box */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-4">
          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border p-2 rounded shadow"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category._id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>

          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border p-2 rounded shadow flex-grow"
          />
        </div>
      </header>

      {/* Add Product Section (Visible to Admin Only) */}
      {isAdmin && (
        <div className="bg-gray-100 p-4 rounded shadow mb-6">
          <h3 className="font-bold text-lg mb-4">Add New Product</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Product Name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
              className="border p-2 rounded shadow"
            />
            <input
              type="number"
              placeholder="Price"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
              className="border p-2 rounded shadow"
            />
            <textarea
              placeholder="Description"
              value={newProduct.description}
              onChange={(e) =>
                setNewProduct({ ...newProduct, description: e.target.value })
              }
              className="border p-2 rounded shadow"
            />
            <select
              value={newProduct.category}
              onChange={(e) =>
                setNewProduct({ ...newProduct, category: e.target.value })
              }
              className="border p-2 rounded shadow"
            >
              <option value="">Select Category</option>
              {categories.map((category) => (
                <option key={category._id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Image URL"
              value={newProduct.imageUrl}
              onChange={(e) =>
                setNewProduct({ ...newProduct, imageUrl: e.target.value })
              }
              className="border p-2 rounded shadow"
            />
          </div>
          <button
            onClick={handleAddProduct}
            className="bg-blue-500 text-white p-2 rounded shadow mt-4 w-full"
          >
            Add Product
          </button>
        </div>
      )}

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product._id} className="border p-4 rounded-md shadow-lg">
              <Link to={`/product/${product._id}`}>
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
                <h2 className="font-bold text-lg">Name: {product.name}</h2>
                <p className="text-sm text-gray-500">
                  Category: {product.category}
                </p>
              </Link>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Home;
