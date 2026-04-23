import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const token = localStorage.getItem("token");

  // Fetch expenses
  const getExpenses = async () => {
    try {
      const res = await axios.get(
        "https://basicfullandmern.onrender.com/expenses",
        {
          headers: { Authorization: token }
        }
      );
      setExpenses(res.data);
    } catch (err) {
      alert("Error fetching expenses");
    }
  };

  // Add expense
  const addExpense = async () => {
    try {
      await axios.post(
        "https://basicfullandmern.onrender.com/expense",
        { title, amount, category },
        {
          headers: { Authorization: token }
        }
      );

      alert("Expense Added");
      getExpenses();

    } catch (err) {
      alert("Error adding expense");
    }
  };

  useEffect(() => {
    getExpenses();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <h3>Add Expense</h3>
      <input
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Amount"
        onChange={(e) => setAmount(e.target.value)}
      />
      <input
        placeholder="Category"
        onChange={(e) => setCategory(e.target.value)}
      />

      <button onClick={addExpense}>Add</button>

      <h3>Your Expenses</h3>
      {expenses.map((exp) => (
        <div key={exp._id}>
          <p>{exp.title} - ₹{exp.amount} ({exp.category})</p>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;