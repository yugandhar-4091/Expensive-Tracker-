import { useState, useEffect } from "react";
import AddTransaction from "./components/AddTransaction";
import SummaryCards from "./components/SummaryCards";
import TransactionList from "./components/TransactionList";
import ThemeToggle from "./components/ThemeToggle";


import "./App.css";

export default function App(){
  const [transactions, setTransactions] = useState([]);
  const [dark, setDark] = useState(false);
  const [month, setMonth] = useState("");

  useEffect(() => {
    setTransactions(JSON.parse(localStorage.getItem("tx")) || []);
  }, []);

  useEffect(() => {
    localStorage.setItem("tx", JSON.stringify(transactions));
  }, [transactions]);

  const visible = month
    ? transactions.filter(t => t.date.includes(month))
    : transactions;

  // 🔔 Spending Alert
  useEffect(()=>{
    const expense = visible
      .filter(t=>t.type==="Expense")
      .reduce((a,b)=>a+b.amount,0);

    if(expense > 10000){
      alert("⚠ You have crossed ₹10,000 spending this month!");
    }
  }, [visible]);

  const downloadCSV = () => {
    const rows = ["Date,Type,Category,Title,Amount"];
    visible.forEach(t => {
      rows.push(`${t.date},${t.type},${t.category},${t.text},${t.amount}`);
    });
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "finance-report.csv";
    a.click();
  };

  return (
    <div className={`app ${dark ? "dark" : ""}`}>
      <ThemeToggle dark={dark} setDark={setDark} />
      <h1>Personal Finance Dashboard</h1>

      <SummaryCards transactions={visible} />

      <div className="tools">
        <input type="month" onChange={e => setMonth(e.target.value)} />
        <button onClick={downloadCSV} className="download-btn">⬇ Download CSV</button>
      </div>

      {/* 📊 Charts */}
   

      <AddTransaction setTransactions={setTransactions} />
      <TransactionList transactions={visible} setTransactions={setTransactions} />
    </div>
  );
}
