import React, { useState } from "react";

export default function TodoForm({ addTodo }) {
  const [text, setText] = useState("");

  const handleAdd = () => {

  if (!text.trim()) {
    alert("⚠ Please enter a task before adding!");
    return;
  }

  addTodo(text);
  setText("");
};

  return (
    <div className="form">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task..."
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}