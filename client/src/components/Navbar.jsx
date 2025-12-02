import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-[#0A57FF] text-white px-4 py-3 shadow-md sticky top-0 z-10">
      <div className="max-w-3xl mx-auto flex items-center">
        
        {/* Left Section */}
        <div className="flex items-center gap-3 flex-1">
          <div className="w-8 h-8 bg-white/20 rounded flex items-center justify-center font-semibold">
            📘
          </div>

          <div className="flex items-center gap-2">
            <h1 className="font-semibold text-lg">My Business</h1>
            {/* ✏️ Button moved here */}
            <button className="opacity-90 text-xl leading-none">✏️</button>
          </div>
        </div>

      </div>
    </header>
  );
}
