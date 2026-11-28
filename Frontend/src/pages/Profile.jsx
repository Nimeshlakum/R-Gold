import React, { useState, useEffect } from "react";

const Profile = () => {
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    role: "",
  });

  useEffect(() => {
    const storedUserInfo = JSON.parse(localStorage.getItem("userInfo"));
    setUserInfo(storedUserInfo);
  }, []);

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg overflow-hidden p-6">
        <div className="text-center">
          {/* User Profile Image */}
          <img
            src="https://www.w3schools.com/w3images/avatar2.png" // Default avatar image
            alt="User Avatar"
            className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-500"
          />
          {/* User Info */}
          <h2 className="text-3xl font-semibold text-gray-800 mb-2">
            {userInfo.name}
          </h2>
          <p className="text-gray-600 mb-1">{userInfo.email}</p>
          <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full inline-block mb-4">
            {userInfo.role}
          </div>

          {/* Additional Info Section */}
          <div className="mt-4 text-gray-700">
            <p className="text-lg font-semibold">Account Settings</p>
            <p className="text-sm mb-2">
              Update your account information and settings here.
            </p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-500 focus:outline-none">
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
