import { useEffect, useState } from "react";
import { getTodos, saveTodos } from "../utils/localStorage";

export default function useTodos() {

  // Default Todos
  const defaultTodos = [
    {
      id: 1,
      text: "Learn React",
      completed: false,
    },
    {
      id: 2,
      text: "Build Advanced Todo App",
      completed: true,
    },
  ];

  // Load localStorage OR default todos
  const [todos, setTodos] = useState(() => {
    const saved = getTodos();
    return saved.length ? saved : defaultTodos;
  });

  const [filter, setFilter] = useState("all");

  // Save Todos
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  // Add Todo
  const addTodo = (text) => {
    if (!text.trim()) return;

    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos([newTodo, ...todos]);
  };

  // Delete Todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // Toggle Complete
  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed }
          : t
      )
    );
  };

  // Edit Todo
  const editTodo = (id, text) => {
    setTodos(
      todos.map((t) =>
        t.id === id
          ? { ...t, text }
          : t
      )
    );
  };

  // Filter Todos
  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;

    if (filter === "completed")
      return t.completed;

    return true;
  });

  return {
    todos: filteredTodos,
    addTodo,
    deleteTodo,
    toggleTodo,
    editTodo,
    filter,
    setFilter,
  };
}