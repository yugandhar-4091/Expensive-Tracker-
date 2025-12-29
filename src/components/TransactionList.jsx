import "./TransactionList.css";

export default function TransactionList({ transactions, setTransactions }) {
  return (
    <div className="card-grid">
      {transactions.map(tx => (
        <div key={tx.id} className="expense-card">
          <div className="card-header">
            <h3>{tx.text}</h3>
            <span className="date">{tx.date}</span>
          </div>

          <p className="category">{tx.category}</p>

          <div className="card-footer">
            <span className={`amount ${tx.type}`}>
              {tx.type === "Expense" ? "-" : "+"}₹{tx.amount}
            </span>
            <button onClick={() =>
              setTransactions(prev => prev.filter(t => t.id !== tx.id))
            }>✕</button>
          </div>
        </div>
      ))}
    </div>
  );
}
