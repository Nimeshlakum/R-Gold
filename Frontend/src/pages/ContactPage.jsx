import React, { useState } from "react";
import { Link } from "react-router-dom";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // State for mobile menu

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData({
      name: "",
      email: "",
      message: "",
    });
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 1000); // Hide popup after 3 seconds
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
      <div className="bg-white text-gray-900 p-8 md:p-16">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold text-center mb-4">
              Contact Us
            </h1>
            <div>
              <h2 className="text-2xl font-bold">Company Location</h2>
              <p className="text-lg">
                1234 R Gold Plus Street, New York, NY, 10001
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Phone Number</h2>
              <p className="text-lg">(123) 456-7898</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Email</h2>
              <p className="text-lg">AshokChavda.com</p>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-semibold mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-lg font-medium">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 mt-2 bg-white text-gray-900 border rounded-lg shadow-sm"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-lg font-medium">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 mt-2 bg-white text-gray-900 border rounded-lg shadow-sm"
                  placeholder="Your Email"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-lg font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full p-3 mt-2 bg-white text-gray-900 border rounded-lg shadow-sm"
                  placeholder="Your Message"
                  rows="4"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Submit
              </button>
            </form>
          </div>
        </div>

        {isSubmitted && (
          <div className="fixed top-0 left-0 w-full h-full bg-white bg-opacity-50 flex justify-center items-center">
            <div className="bg-green-600 text-white p-6 rounded-lg shadow-lg">
              <p className="text-xl text-center">Response Sent!</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default ContactPage;
