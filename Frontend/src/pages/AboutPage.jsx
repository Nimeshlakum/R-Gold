import React, { useState } from "react";
import { Link } from "react-router-dom";

function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false); // State for mobile menu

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
      <div className="bg-white text-gray-900 p-8 md:p-16">
        <div className="max-w-screen-xl mx-auto">
          <h1 className="text-4xl font-semibold text-center mb-8">
            About R Gold Plus
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Who We Are</h2>
              <p className="text-lg mb-4">
                R Gold Plus is your one-stop destination for high-quality
                ceramic pots and much more. We specialize in providing
                beautiful, handmade ceramic products that add a touch of
                elegance to your home or business. Currently, we offer wholesale
                ceramic products only. Single product orders are not available
                at this time.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg mb-4">
                Our mission at R Gold Plus is to deliver superior quality
                ceramic products to wholesalers, ensuring that businesses and
                individuals alike can access unique and durable ceramic pieces.
                We aim to be a leading supplier of ceramic goods that inspire
                and enhance the spaces they occupy.
              </p>
            </div>
          </div>
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-4">What We Offer</h2>
            <ul className="list-disc pl-5 text-lg space-y-3">
              <li>Wholesale ceramic pots and decorative items</li>
              <li>Variety of ceramic styles and designs</li>
              <li>High-quality, durable products</li>
              <li>Customization options for bulk orders</li>
              <li>Eco-friendly production processes</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default AboutPage;
