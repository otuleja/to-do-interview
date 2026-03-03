"use client";

import { TodoApp } from "./components/TodoApp";

export default function Main() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <TodoApp />
    </main>
  );
}
