
import React, { useState, useEffect, createContext } from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import ExpenseChart from "./ExpenseChart";

export const ExpenseContext = createContext();

export default function App() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("expenses");
    if (saved) setExpenses(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (exp) => setExpenses([...expenses, exp]);
  const deleteExpense = (id) => setExpenses(expenses.filter(e => e.id !== id));

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense, deleteExpense }}>
      <div style={{ padding: 20 }}>
        <h2>Daily Expense Tracker</h2>
        <ExpenseForm />
        <ExpenseList />
        <ExpenseChart />
      </div>
    </ExpenseContext.Provider>
  );
}
