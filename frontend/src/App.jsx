import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";
import api from "./api";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/token/", { username, password });
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      navigate("/dashboard");
    } catch {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="auth-page">
      <form onSubmit={submit} className="auth-card">
        <h1>💸 ExpenseWise</h1>
        <p>Sign in to track your spending</p>
        <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <span className="error">{error}</span>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({ title: "", amount: "", date: new Date().toISOString().slice(0, 10) });

  const load = async () => {
    const [s, e] = await Promise.all([api.get("/dashboard/summary/"), api.get("/expenses/")]);
    setSummary(s.data);
    setExpenses(e.data);
  };

  useEffect(() => { load(); }, []);

  const addExpense = async (e) => {
    e.preventDefault();
    await api.post("/expenses/", { ...form, amount: parseFloat(form.amount) });
    setForm({ title: "", amount: "", date: new Date().toISOString().slice(0, 10) });
    load();
  };

  const pieData = summary && {
    labels: summary.by_category.map((c) => c.category__name || "Uncategorized"),
    datasets: [{
      data: summary.by_category.map((c) => c.total),
      backgroundColor: ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#3b82f6", "#a855f7"],
    }],
  };

  return (
    <div className="dashboard">
      <header>
        <h1>💸 ExpenseWise</h1>
        <span>{summary?.month}</span>
      </header>

      <div className="stats-row">
        <div className="stat-card">
          <p>Total Spent</p>
          <h2>₹{summary?.total_spent ?? 0}</h2>
        </div>
        <div className="stat-card">
          <p>Budget Limit</p>
          <h2>{summary?.budget_limit ? `₹${summary.budget_limit}` : "Not set"}</h2>
        </div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <h3>Spending by Category</h3>
          {pieData && summary.by_category.length > 0
            ? <Pie data={pieData} />
            : <p className="empty">No expenses yet this month</p>}
        </div>

        <div className="panel">
          <h3>Add Expense</h3>
          <form onSubmit={addExpense} className="expense-form">
            <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <input placeholder="Amount" type="number" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
            <button type="submit">Add</button>
          </form>

          <ul className="expense-list">
            {expenses.slice(0, 6).map((e) => (
              <li key={e.id}>
                <span>{e.title}</span>
                <strong>₹{e.amount}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const isAuthed = !!localStorage.getItem("access");
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={isAuthed ? <Dashboard /> : <Navigate to="/" />} />
    </Routes>
  );
}
