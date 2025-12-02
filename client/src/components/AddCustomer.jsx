import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";

export default function AddCustomer({ onClose }) {
  const [type, setType] = useState("customer");

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center overflow-y-auto p-4 z-50">
      <div className="bg-white w-full max-w-md rounded-lg shadow-lg pb-6">

        {/* Header */}
        <div className="flex items-center gap-3 bg-[#0A57FF] text-white px-4 py-3 rounded-t-lg">
          <button onClick={onClose}>
            <FaArrowLeft size={18} />
          </button>
          <h2 className="text-lg font-semibold">Add Party</h2>
        </div>

        {/* Form */}
        <div className="p-4 space-y-5">

          <input
            type="text"
            placeholder="Party name"
            className="w-full border border-gray-300 rounded px-3 py-3 text-gray-700"
          />

          <div className="flex gap-3">
            <div className="w-20 border rounded flex items-center justify-center text-lg">🇮🇳 +91</div>
            <input
              type="number"
              placeholder="Mobile Number"
              className="flex-1 border border-gray-300 rounded px-3 py-3"
            />
          </div>

          <div>
            <p className="text-gray-700 mb-2">Who are they?</p>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="type"
                  checked={type === "customer"}
                  onChange={() => setType("customer")}
                />
                Customer
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="type"
                  checked={type === "supplier"}
                  onChange={() => setType("supplier")}
                />
                Supplier
              </label>
            </div>
          </div>

          <button className="text-[#0A57FF] font-semibold">
            + ADD GSTIN & ADDRESS (OPTIONAL)
          </button>

          <button className="w-full bg-[#0A57FF] text-white py-3 rounded-lg text-sm font-semibold">
            ADD CUSTOMER
          </button>
        </div>
      </div>
    </div>
  );
}
