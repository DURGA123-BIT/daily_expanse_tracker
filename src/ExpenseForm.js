
import React, { useState, useContext } from "react";
import { ExpenseContext } from "./App";

export default function ExpenseForm() {
  const { addExpense } = useContext(ExpenseContext);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title || !amount || !category || !date) return;

    addExpense({
      id: Date.now(),
      title,
      amount: parseFloat(amount),
      category,
      date
    });

    setTitle(""); setAmount(""); setCategory(""); setDate("");
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 20 }}>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input placeholder="Amount" type="number" value={amount} onChange={e=>setAmount(e.target.value)} />
      <input placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} />
      <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
      <button>Add</button>
    </form>
  );
}
