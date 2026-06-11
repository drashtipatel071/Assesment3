import React from "react";
import useTodos from "./hooks/useTodos";

import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import FilterBar from "./components/FilterBar";

import "./App.css";

export default function App() {

  const {
    todos,
    addTodo,
    deleteTodo,
    toggleTodo,
    editTodo,
    filter,
    setFilter,
  } = useTodos();

  // CLEAR ALL TASKS
  const clearAll = () => {
    if (window.confirm("Clear all tasks?")) {
      localStorage.removeItem("todos");
      window.location.reload();
    }
  };

  return (
    <div className="app">

      <div className="container">

        <Header />

        <TodoForm addTodo={addTodo} />

        <FilterBar
          filter={filter}
          setFilter={setFilter}
        />

        {/* TASK ACTIONS */}
        <div className="task-actions">

          <button className="task-count">
            Total Tasks: {todos.length}
          </button>

          <button
            className="clear-btn"
            onClick={clearAll}
          >
            Clear All
          </button>

        </div>

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
        />

      </div>
    </div>
  );
}