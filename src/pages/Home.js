import React, { useContext, useMemo, useState } from "react";
import { TodoContext } from "../context/TodoContext";
import AddTodoForm from "../components/AddTodoForm";
import TodoItem from "../components/TodoItem";
import Filters from "../components/Filters";
import useKeyboard from "../hooks/useKeyboard"; 
import { CustomThemeContext } from "../context/ThemeContext";
import { Typography, Button, Divider } from "@mui/material";
import Footer from "../components/Footer";

export default function Home() {
  const { todos, updateTodo, deleteTodo, toggleTodo, stats, clearCompleted } =
    useContext(TodoContext);
  const { toggleTheme } = useContext(CustomThemeContext);

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("new");
  
   useKeyboard({
    onNew: () => {
      document.querySelector("#add-todo-input")?.focus();
    },
    onToggle: () => toggleTheme(),
  });

  const visible = useMemo(() => {
    let list = [...todos];

    if (filter === "active") list = list.filter((t) => !t.completed);
    if (filter === "completed") list = list.filter((t) => t.completed);

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((t) =>
        (t.title + t.description + t.category).toLowerCase().includes(q)
      );
    }

    if (sortBy === "due_asc") list.sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || ""));
    else if (sortBy === "due_desc") list.sort((a, b) => (b.dueDate || "").localeCompare(a.dueDate || ""));
    else list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return list;
  }, [todos, filter, search, sortBy]);

  const handleEdit = (todo) => {
    const title = prompt("New title?", todo.title);
    if (title) updateTodo(todo.id, { title });
  };

  return (
    <>
      <Typography variant="h3" sx={{ mb: 2, fontWeight: 700, textAlign: "center" }}>
        ✨ Todo Manager
      </Typography>

      <Button variant="outlined" onClick={toggleTheme} sx={{ mb: 3, display: "block", mx: "auto" }}>
        Toggle Dark / Light
      </Button>

      <Typography variant="body2" sx={{ mb: 2, textAlign: "center" }}>
        Total: {stats.total} | Active: {stats.active} | Completed: {stats.completed}
      </Typography>

      <AddTodoForm />

      <Filters
        filter={filter} setFilter={setFilter}
        search={search} setSearch={setSearch}
        sortBy={sortBy} setSortBy={setSortBy}
      />

      {visible.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={deleteTodo}
          onToggle={toggleTodo}
          onEdit={handleEdit}
        />
      ))}

      <Button
        variant="contained"
        color="secondary"
        fullWidth
        sx={{ mt: 3 }}
        onClick={clearCompleted}
      >
        Clear Completed Tasks
      </Button>

      <Divider sx={{ my: 3 }} />

      
    </>
  );
}
