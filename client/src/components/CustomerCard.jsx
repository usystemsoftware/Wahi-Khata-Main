import React from "react";

export default function CustomerCard({ name = "Ankit Rajput", subtitle = "7 months ago", amount = 61 }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-lg font-semibold">A</div>
        <div>
          <div className="font-semibold">{name}</div>
          <div className="text-gray-500 text-sm">{subtitle}</div>
        </div>
      </div>
      <div className="text-green-600 font-bold text-lg">₹ {amount}</div>
    </div>
  );
}
