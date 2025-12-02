import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaFilePdf, FaFilter } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";

import CustomerCard from "../components/CustomerCard";
import AddCustomer from "../components/AddCustomer";
import AddCustomerButton from "../components/AddCustomerButton";
import CustomersList from "../components/CustomersList";

const UPLOADED_BANNER = "/mnt/data/WhatsApp Image 2025-11-24 at 11.00.30 AM.jpeg";

export default function Dashboard() {
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const navigate = useNavigate(); // For routing to /more

  return (
    <>
      {/* Add Customer Popup */}
      {showAddCustomer && (
        <AddCustomer onClose={() => setShowAddCustomer(false)} />
      )}

      <main className="max-w-3xl mx-auto pb-40">
        {/* Tabs */}
        <div className="flex bg-white mt-3 shadow">
          <button className="flex-1 py-3 text-blue-600 border-b-4 border-blue-500 font-semibold">
            CUSTOMERS
          </button>
          <button className="flex-1 py-3 text-gray-600">SUPPLIERS</button>
        </div>

        {/* Summary Card */}
        <section className="bg-white mx-4 mt-4 rounded-xl shadow p-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 text-center border-r pr-4">
              <div className="text-sm text-gray-500">You will give</div>
              <div className="text-green-600 text-2xl font-bold mt-1">₹ 61</div>
            </div>
            <div className="flex-1 text-center pl-4">
              <div className="text-sm text-gray-500">You will get</div>
              <div className="text-red-600 text-2xl font-bold mt-1">₹ 0</div>
            </div>
          </div>

          <button className="mt-4 w-full flex items-center justify-center gap-2 text-blue-600 font-semibold border rounded-md py-2">
            <FaFilePdf /> View Reports
          </button>
        </section>

        {/* Loan Banner */}
        <section className="mx-4 mt-4 rounded-xl shadow overflow-hidden">
          <img
            alt="loan-banner"
            src={UPLOADED_BANNER}
            className="w-full object-cover h-36 sm:h-44"
          />
          <div className="bg-blue-50 px-4 py-3">
            <div className="font-semibold text-lg">Get upto ₹5 lakh business loan</div>
            <div className="text-gray-600 text-sm">Loan requirement</div>

            <div className="mt-3 w-full bg-white rounded-full h-2">
              <div className="h-2 bg-blue-500 rounded-full w-1/3" />
            </div>

            <div className="mt-3 text-right">
              <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold">
                CHECK OFFER →
              </button>
            </div>
          </div>
        </section>

        {/* Search / Filter / Cashbook */}
        <div className="mx-4 mt-4 flex gap-2 items-center">
          <div className="flex items-center bg-white px-3 py-2 rounded-lg shadow w-full">
            <IoSearch size={22} className="text-gray-500" />
            <input className="ml-2 w-full outline-none" placeholder="Search Customer" />
          </div>

          <button className="bg-white px-3 py-2 rounded-lg shadow text-gray-700">
            <FaFilter />
          </button>

          <button className="bg-white px-3 py-2 rounded-lg shadow text-gray-700">
            Cashbook
          </button>
        </div>

        {/* Customer List */}
        <div className="mx-4 mt-4">
          <CustomersList />
        </div>

        {/* Floating Add Customer Button */}
        <div onClick={() => setShowAddCustomer(true)}>
          <AddCustomerButton />
        </div>

        {/* Bottom Nav */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-md py-3 flex justify-around">
          <div className="flex flex-col items-center text-blue-600">
            <div>👥</div>
            <div className="text-xs">Parties</div>
          </div>
          <div className="flex flex-col items-center text-gray-500">
            <div>💰</div>
            <div className="text-xs">Loans</div>
          </div>
          <div
            className="flex flex-col items-center text-gray-500 cursor-pointer"
            onClick={() => navigate("/more")}
          >
            <div>⋯</div>
            <div className="text-xs">More</div>
          </div>
        </nav>
      </main>
    </>
  );
}
