
import React, { useContext, useState } from "react";
import { ExpenseContext } from "./App";

export default function ExpenseList() {
  const { expenses, deleteExpense } = useContext(ExpenseContext);
  const [filter, setFilter] = useState("");

  const filtered = expenses.filter(e =>
    e.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <input
        placeholder="Filter by category"
        value={filter}
        onChange={(e)=>setFilter(e.target.value)}
      />
      <ul>
        {filtered.map(e=>(
          <li key={e.id}>
            {e.title} - ₹{e.amount} - {e.category} - {e.date}
            <button onClick={()=>deleteExpense(e.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
