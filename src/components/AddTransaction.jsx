import { useState } from "react";
import "./AddTransaction.css";

export default function AddTransaction({ setTransactions }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Income");
  const [category, setCategory] = useState("Food");

  const submit = () => {
    if (!text || !amount) return;

    setTransactions(prev => [
      ...prev,
      {
        id: Date.now(),
        text,
        amount: +amount,
        type,
        category,
        date: new Date().toLocaleDateString()
      }
    ]);

    setText(""); setAmount("");
  };

  return (
    <div className="tx-form">
      <input placeholder="Title" value={text} onChange={e => setText(e.target.value)} />
      <input type="number" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} />
      <select onChange={e => setType(e.target.value)}>
        <option>Income</option>
        <option>Expense</option>
      </select>
      <select onChange={e => setCategory(e.target.value)}>
        <option>Food</option>
        <option>Rent</option>
        <option>Shopping</option>
        <option>Travel</option>
        <option>Bills</option>
        <option>Others</option>
      </select>
      <button onClick={submit}>Add Transaction</button>
    </div>
  );
}
