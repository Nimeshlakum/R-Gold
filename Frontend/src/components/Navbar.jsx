import React, { useState } from "react";
import { GrMail } from "react-icons/gr";
import { FaUser, FaLock } from "react-icons/fa";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { Link } from "react-router-dom";

function Navbar() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo")); // Retrieve user info from localStorage

  const [isOpen, setIsOpen] = useState(false); // Track the dropdown state

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    window.location.href = "/login";
  };

  return (
    <div className="w-full bg-white">
      {/* Header Top */}
      <div className="header-top bg-[#eeeeee] md-lg:hidden">
        <div className="w-[85%] lg:w-[90%] mx-auto">
          <div className="flex w-full justify-between items-center h-[50px] text-slate-500">
            <div className="flex justify-start items-center gap-4">
              {/* Email */}
              <div className="flex items-center gap-2 text-sm">
                <GrMail />
                <span>Ashokchavda@gmail.com</span>
              </div>

              {/* Separator */}
              <span className="text-gray-400">|</span>

              {/* Flag */}
              <div className="flex items-center gap-1 cursor-pointer">
                <img
                  src="/Flag_of_India.png"
                  alt="India Flag"
                  style={{ width: "20px", height: "auto" }}
                />
                <MdOutlineKeyboardArrowDown />
              </div>
            </div>

            {/* Login/User Icon */}
            <div className="relative">
              {userInfo ? (
                <div
                  className="flex cursor-pointer justify-center items-center gap-2 text-sm"
                  onClick={toggleDropdown}
                >
                  <FaUser />
                  <span>{userInfo.name}</span>
                  <MdOutlineKeyboardArrowDown />
                </div>
              ) : (
                <Link
                  to="/login"
                  className="flex cursor-pointer justify-center items-center gap-2 text-sm"
                >
                  <FaLock />
                  <span>Login</span>
                  <MdOutlineKeyboardArrowDown />
                </Link>
              )}

              {/* Dropdown menu */}
              {isOpen && userInfo && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-300 rounded shadow-lg z-10">
                  <ul className="flex flex-col p-2">
                    <li>
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Profile
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={handleLogout}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
