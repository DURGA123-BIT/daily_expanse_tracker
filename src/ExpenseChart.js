
import React, { useContext } from "react";
import { ExpenseContext } from "./App";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function ExpenseChart() {
  const { expenses } = useContext(ExpenseContext);

  const monthly = {};
  expenses.forEach(e=>{
    const month = e.date.slice(0,7);
    if (!monthly[month]) monthly[month]=0;
    monthly[month]+=e.amount;
  });

  const data = Object.keys(monthly).map(m=>({ month:m, total:monthly[m] }));

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Monthly Expense Chart</h3>
      <BarChart width={400} height={300} data={data}>
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="total" />
      </BarChart>
    </div>
  );
}
