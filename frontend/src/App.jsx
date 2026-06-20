import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/expenses"
      );
      setExpenses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const addExpense = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(
          `http://localhost:5000/api/expenses/${editId}`,
          {
            title,
            amount,
            category,
          }
        );

        setEditId(null);
      } else {
        await axios.post(
          "http://localhost:5000/api/expenses",
          {
            title,
            amount,
            category,
          }
        );
      }

      setTitle("");
      setAmount("");
      setCategory("");

      fetchExpenses();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/expenses/${id}`
      );

      fetchExpenses();
    } catch (error) {
      console.log(error);
    }
  };

  const editExpense = (expense) => {
    setTitle(expense.title);
    setAmount(expense.amount);
    setCategory(expense.category);
    setEditId(expense._id);
  };

  const totalExpense = expenses.reduce(
    (total, expense) => total + (expense.amount || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-6">

        <h1 className="text-4xl font-bold text-center text-blue-600 mb-4">
          MERN Expense Tracker
        </h1>

        <div className="bg-blue-100 text-blue-700 p-4 rounded-lg mb-6 text-center">
          <h2 className="text-2xl font-semibold">
            Total Expense: ₹{totalExpense}
          </h2>
        </div>

        <form
          onSubmit={addExpense}
          className="grid md:grid-cols-4 gap-3 mb-8"
        >
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white rounded-lg px-4 py-3 hover:bg-blue-700 transition"
          >
            {editId ? "Update Expense" : "Add Expense"}
          </button>
        </form>

        <h2 className="text-3xl font-bold mb-4">
          Expenses
        </h2>

        {expenses.length === 0 ? (
          <p className="text-gray-500">
            No expenses found.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {expenses.map((expense) => (
              <div
                key={expense._id}
                className="bg-gray-50 border rounded-xl p-4 shadow-sm hover:shadow-md transition"
              >
                <h3 className="text-xl font-bold text-gray-800">
                  {expense.title}
                </h3>

                <p className="text-green-600 text-lg font-semibold mt-2">
                  ₹{expense.amount}
                </p>

                <p className="text-gray-600 mt-1">
                  Category: {expense.category}
                </p>

                <button
                  onClick={() =>
                    deleteExpense(expense._id)
                  }
                  className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                >
                  Delete
                </button>

                <button
                  onClick={() =>
                    editExpense(expense)
                  }
                  className="mt-4 ml-2 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
                >
                  Edit
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;