import React, { useEffect, useState } from "react";

export default function More() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUserDetails();
  }, []);

  const fetchUserDetails = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch("http://localhost:5000/api/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to fetch user");

      const data = await res.json();
      setUser(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6">More Options</h2>

      {/* Shop Code */}
      <div className="bg-white shadow rounded-lg p-4 mb-4">
        <p className="text-gray-500 text-sm">Your Shop Code</p>
        <p className="text-xl font-bold text-blue-600 mt-1">
          {user?.shopCode || "Loading..."}
        </p>
      </div>

      {/* Name */}
      <div className="bg-white shadow rounded-lg p-4 mb-4">
        <p className="text-gray-500 text-sm">Name</p>
        <p className="text-lg font-semibold mt-1">{user?.fullName || "Loading..."}</p>
      </div>

      {/* Email */}
      <div className="bg-white shadow rounded-lg p-4 mb-4">
        <p className="text-gray-500 text-sm">Email</p>
        <p className="text-lg mt-1">{user?.email || "Loading..."}</p>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="w-full mt-4 bg-red-500 text-white py-3 rounded-lg font-semibold"
      >
        Logout
      </button>
    </div>
  );
}
