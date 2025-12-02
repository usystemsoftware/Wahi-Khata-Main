import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../utils/api";


export default function Ledger() {
const { customerId } = useParams();
const [transactions, setTransactions] = useState([]);
const [amount, setAmount] = useState(0);


const load = async () => {
const res = await api.get(`/transactions/${customerId}`);
setTransactions(res.data);
};


const addTxn = async (type) => {
await api.post(`/transactions/${customerId}`, { amount, type });
setAmount(0);
load();
};


useEffect(() => {
load();
}, []);


return (
<div className="p-6">
<h1 className="text-xl font-bold mb-4">Ledger</h1>


<div className="mb-4">
<input
className="border p-2 mr-2"
placeholder="Amount"
type="number"
value={amount}
onChange={(e) => setAmount(e.target.value)}
/>
<button
onClick={() => addTxn("give")}
className="bg-green-600 text-white p-2 mr-2"
>
You Gave
</button>
<button
onClick={() => addTxn("got")}
className="bg-blue-600 text-white p-2"
>
You Got
</button>
</div>


{transactions.map((t) => (
<div
key={t._id}
className="border p-3 mb-2 flex justify-between"
>
<span>{t.type === "give" ? "You gave" : "You got"}</span>
<span>₹{t.amount}</span>
</div>
))}
</div>
);
}