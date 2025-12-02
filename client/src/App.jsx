import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import More from "./components/more";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Signup />} />
         <Route path="login" element={<Login />} />
         <Route path="dashboard" element={<Dashboard/>} />
         <Route path="more" element={<More/>}  />
      </Routes>
    </div>
  );
}
