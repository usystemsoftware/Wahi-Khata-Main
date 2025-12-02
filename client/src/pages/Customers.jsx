import { useEffect, useState } from "react";
import api from "../utils/api";
import { Link } from "react-router-dom";


export default function Customers() {
const [customers, setCustomers] = useState([]);


const load = async () => {
const res = await api.get("/customers");
setCustomers(res.data);
};


useEffect(() => {
load();
}, []);


return (
<div className="p-6">
<h1 className="text-xl font-bold mb-4">Customers</h1>
{customers.map((c) => (
<Link
to={`/ledger/${c._id}`}
key={c._id}
className="block border p-3 mb-2 hover:bg-gray-100"
>
{c.name} — ₹{c.balance}
</Link>
))}
</div>
);
}