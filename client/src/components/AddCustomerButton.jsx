import { useState } from "react";
import AddCustomer from "./AddCustomer";
import { FaUserPlus } from "react-icons/fa";

export default function AddCustomerButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      
      <button
        className="fixed bottom-20 right-5 bg-pink-700 text-white px-5 py-3 rounded-full shadow-lg flex items-center gap-2 text-base font-semibold"
        onClick={() => setOpen(true)}
      >
         <FaUserPlus /> ADD CUSTOMER
      </button>

    
      {open && <AddCustomer onClose={() => setOpen(false)} />}
    </>
  );
}
