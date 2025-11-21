import { useCallback, useEffect, useMemo, useState } from "react";
import { v4 as uuid } from "uuid";

export default function useTodos(storageKey = "todos_app") {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(todos));
  }, [storageKey, todos]);

  const addTodo = useCallback((data) => {
    const item = { id: uuid(), title: data.title, description: data.description || "", category: data.category || "general", dueDate: data.dueDate || null, completed:false, createdAt: new Date().toISOString() };
    setTodos(t => [item, ...t]);
  }, []);

  const updateTodo = useCallback((id, patch) => {
    setTodos(t => t.map(x => x.id === id ? { ...x, ...patch } : x));
  }, []);

  const deleteTodo = useCallback((id) => setTodos(t => t.filter(x => x.id !== id)), []);

  const toggleTodo = useCallback((id) => setTodos(t => t.map(x => x.id === id ? { ...x, completed: !x.completed } : x)), []);

  const clearCompleted = useCallback(() => setTodos(t => t.filter(x => !x.completed)), []);

  const stats = useMemo(() => ({
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length
  }), [todos]);

  return { todos, addTodo, updateTodo, deleteTodo, toggleTodo, clearCompleted, stats, setTodos };
}
