import "./SummaryCards.css";

export default function SummaryCards({ transactions }) {
  const income = transactions
    .filter(t => t.type === "Income")
    .reduce((a,b)=>a+b.amount,0);

  const expense = transactions
    .filter(t => t.type === "Expense")
    .reduce((a,b)=>a+b.amount,0);

  const balance = income - expense;

  return (
    <div className="cards">
      <div className="card income">Income ₹{income}</div>
      <div className="card expense">Expense ₹{expense}</div>
      <div className="card balance">Balance ₹{balance}</div>
    </div>
  );
}
