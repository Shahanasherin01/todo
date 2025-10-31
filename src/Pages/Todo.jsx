import React, { useState } from "react";

const Todo = () => {
  const [data, setData] = useState({ task: "" });
  const [submittedData, setSubmittedData] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (event) => {
    setData({ ...data, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!data.task.trim()) return alert("Please enter a task!");
    setSubmittedData([...submittedData, data]);
    setData({ task: "" });
  };

  const handleDelete = (taskToDelete) => {
    const updatedData = submittedData.filter((item) => item !== taskToDelete);
    setSubmittedData(updatedData);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditText(submittedData[index].task);
    setIsEditing(true);
  };

  const handleUpdate = () => {
    if (!editText.trim()) return alert("Task cannot be empty!");
    const updatedTasks = [...submittedData];
    updatedTasks[editIndex].task = editText;
    setSubmittedData(updatedTasks);
    setIsEditing(false);
    setEditText("");
    setEditIndex(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-100 to-gray-200 flex flex-col items-center py-10 text-gray-800 font-inter">
      {/* Header */}
      <h1 className="text-5xl font-extrabold text-center mb-10 text-indigo-700 tracking-tight drop-shadow-sm">
        🗓️ Todo 
      </h1>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-md w-full bg-white/80 backdrop-blur-sm border border-gray-200 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
      >
        <input
          type="text"
          name="task"
          value={data.task}
          onChange={handleChange}
          placeholder="Enter your task..."
          className="w-full p-3 text-sm text-gray-700 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all placeholder-gray-400"
          required
        />
        <input
          type="submit"
          value="Add Task"
          className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg cursor-pointer transition-all duration-300 shadow-md"
        />
      </form>

      {/* Task List */}
      <div className="max-w-2xl w-full mt-10 space-y-4 px-4">
        {submittedData.length === 0 && (
          <p className="text-center text-gray-500 italic mt-6">
            No tasks yet — start adding your todos ✅
          </p>
        )}

        {submittedData.map((item, index) => (
          <div
            key={index}
            className="p-4 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md flex justify-between items-center transition-all duration-200"
          >
            <div>
              <h1 className="font-medium text-gray-800 text-base tracking-wide">
                {index + 1}. {item.task}
              </h1>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(index)}
                type="button"
                className="px-4 py-1.5 text-sm font-medium rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white transition-all shadow-sm"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item)}
                className="px-4 py-1.5 text-sm font-medium rounded-lg bg-rose-500 hover:bg-rose-600 text-white transition-all shadow-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-2xl w-80 border border-gray-200 text-center">
            <h2 className="text-xl font-semibold mb-4 text-indigo-700">
              ✏️ Edit Task
            </h2>

            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 text-gray-700 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Update task..."
            />

            <div className="flex justify-between">
              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-medium transition-all shadow-sm"
              >
                Update
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-gray-400 hover:bg-gray-500 rounded-lg text-white font-medium transition-all shadow-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-12 text-sm text-gray-500 italic">
        “Stay organized, stay productive.” — Todo 
      </footer>
    </div>
  );
};

export default Todo;
