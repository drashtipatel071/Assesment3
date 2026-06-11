import React, { useState } from "react";

export default function TodoItem({
  todo,
  deleteTodo,
  toggleTodo,
  editTodo,
}) {

  const [editMode, setEditMode] = useState(false);
  const [value, setValue] = useState(todo.text);

  const handleSave = () => {
    editTodo(todo.id, value);
    setEditMode(false);
  };

  return (
    <div className={todo.completed ? "todo done" : "todo"}>

      {/* LEFT SIDE */}
      <div className="todo-left">

        {/* CHECKBOX */}
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />

        {/* EDIT OR TEXT */}
        {editMode ? (
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        ) : (
          <span>{todo.text}</span>
        )}

      </div>

      {/* ACTION BUTTONS */}
      <div className="actions">

        {editMode ? (
          <button onClick={handleSave}>
            Save
          </button>
        ) : (
          <button onClick={() => setEditMode(true)}>
            Edit
          </button>
        )}

        <button onClick={() => deleteTodo(todo.id)}>
          Delete
        </button>

      </div>
    </div>
  );
}