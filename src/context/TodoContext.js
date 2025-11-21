import React, { createContext } from "react";
import useTodos from "../hooks/useTodos";

export const TodoContext = createContext();

export default function TodoProvider({ children }) {
  // For group/user separation you can pass dynamic key like `todos_group_${id}`
  const api = useTodos("todos_app");
  return <TodoContext.Provider value={api}>{children}</TodoContext.Provider>;
}
