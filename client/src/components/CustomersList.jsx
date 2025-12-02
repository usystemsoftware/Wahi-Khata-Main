import { useState } from "react";
import axios from "axios";

const CustomersList = () => {
  const [customers, setCustomers] = useState([
    { name: "Ankit Rajput", phone: "9876543210", address: "Delhi" },
  ]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [open, setOpen] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.phone) {
      alert("Name and Phone number required!");
      return;
    }

    try {
      const token = localStorage.getItem("token"); // 🔑 Get JWT token

      const response = await axios.post(
        "https://localhost:7031/api/Customer/add", // ✔ Correct .NET endpoint

        {
          name: form.name,
          mobile: form.phone, // ✔ Backend expects 'mobile', NOT 'phone'
          address: form.address,
        },

        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // ✔ Send token
          },
        }
      );

      console.log("Saved in .NET:", response.data);

      setCustomers([...customers, form]);
      setForm({ name: "", phone: "", address: "" });
      setOpen(false);

      alert("Customer saved successfully!");
    } catch (error) {
      console.error(error);

      if (error.response?.status === 401) {
        alert("Unauthorized: Invalid or expired token");
      } else {
        alert("Failed to save customer");
      }
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px" }}>
      <h2 style={{ fontWeight: "bold", fontSize: "22px" }}>Customers</h2>

      <button
        onClick={() => setOpen(true)}
        style={{
          padding: "10px 20px",
          background: "#2b6cb0",
          color: "white",
          borderRadius: "6px",
          marginTop: "10px",
        }}
      >
        Add Customer
      </button>

      {open && (
        <div
          style={{
            marginTop: "20px",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            background: "white",
          }}
        >
          <input
            placeholder="Party Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <input
            placeholder="Mobile Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <input
            placeholder="Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <button
            onClick={handleSubmit}
            style={{
              padding: "10px 20px",
              background: "green",
              color: "white",
              borderRadius: "6px",
              width: "100%",
            }}
          >
            Save Customer
          </button>
        </div>
      )}

      <div style={{ marginTop: "30px" }}>
        <h3 style={{ marginBottom: "10px", fontWeight: "bold" }}>
          Customer List
        </h3>

        {customers.map((cust, index) => (
          <div
            key={index}
            style={{
              padding: "12px",
              background: "#f5f5f5",
              borderRadius: "6px",
              marginBottom: "10px",
            }}
          >
            <p style={{ fontSize: "18px", fontWeight: "bold" }}>
              {cust.name}
            </p>
            <p>📞 {cust.phone}</p>
            <p>📍 {cust.address}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomersList;
