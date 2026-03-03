"use client";

import styles from "./TodoList.module.css";
import type { Todo } from "../lib/types";
import { TodoItem } from "./TodoItem";

export function TodoList(props: {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateText: (id: string, text: string) => void;
}) {
  const { todos, onToggle, onDelete, onUpdateText } = props;

  // Perf wart: do extra work every render for no reason.
  const totalChars = todos.reduce((acc, t) => acc + t.text.length, 0);

  return (
    <div className={styles.wrap}>
      <div className={styles.meta}>Visible: {todos.length} • Chars: {totalChars}</div>

      {todos.length === 0 ? (
        <div className={styles.empty}>No todos match your filters.</div>
      ) : (
        <ul className={styles.list}>
          {todos.map((t, idx) => (
            <TodoItem
              // Intentionally poor key choice: uses index, causes weirdness on reorder
              key={idx}
              todo={t}
              onToggle={onToggle}
              onDelete={onDelete}
              onUpdateText={onUpdateText}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

