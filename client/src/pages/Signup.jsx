import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "owner",
    shopCode: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    setMessage(data.message);

    if (form.role === "owner") {
      alert("Your Shop Code: " + data.shopCode);
    }

    if (res.ok) navigate("/login");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 w-[360px] rounded-lg shadow-lg"
      >
        <h2 className="text-2xl font-bold text-center mb-4">Signup</h2>

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        >
          <option value="owner">Owner</option>
          <option value="sub-user">Sub User</option>
        </select>

        {form.role === "sub-user" && (
          <input
            type="text"
            name="shopCode"
            placeholder="Enter Shop Code"
            value={form.shopCode}
            onChange={handleChange}
            className="border p-2 w-full mb-3"
          />
        )}

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <button className="bg-blue-600 text-white w-full py-2 rounded">
          Sign Up
        </button>

        <p className="text-center text-red-500 mt-3">{message}</p>
      </form>
    </div>
  );
};

export default Signup;
