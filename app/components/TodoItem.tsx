"use client";

import { useEffect, useState } from "react";
import styles from "./TodoItem.module.css";
import type { Todo } from "../lib/types";

export function TodoItem(props: {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateText: (id: string, text: string) => void;
}) {
  const { todo, onToggle, onDelete, onUpdateText } = props;
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const [now, setNow] = useState(() => Date.now());

  // State chaos: local draft tries to stay in sync with props, but also overwrites itself.
  useEffect(() => {
    // Intentionally doing derived-state sync in an effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDraft(todo.text);
  }, [todo.text]);

  // Perf wart: timers per-row
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 2000);
    return () => window.clearInterval(t);
  }, []);

  const age = Math.max(0, now - todo.createdAt);

  return (
    <li className={styles.item}>
      <label className={styles.left}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        {isEditing ? (
          <input
            className={styles.edit}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={() => {
              setIsEditing(false);
              onUpdateText(todo.id, draft);
            }}
          />
        ) : (
          <span className={todo.completed ? styles.done : styles.text}>
            {todo.text}
          </span>
        )}
      </label>

      <div className={styles.right}>
        <span className={styles.age} title="ms since created">
          {age}ms
        </span>
        <button
          className={styles.btn}
          type="button"
          onClick={() => setIsEditing((v) => !v)}
        >
          {isEditing ? "Save?" : "Edit"}
        </button>
        <button className={styles.danger} type="button" onClick={() => onDelete(todo.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

