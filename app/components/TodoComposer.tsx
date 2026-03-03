"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./TodoComposer.module.css";

export function TodoComposer({ onAdd }: { onAdd: (text: string) => void }) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Slightly annoying UX on purpose: auto-focus keeps stealing focus.
  useEffect(() => {
    const t = window.setInterval(() => {
      inputRef.current?.focus();
    }, 7000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <form
      className={styles.row}
      onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onAdd(text);
        setText("");
      }}
    >
      <input
        ref={inputRef}
        className={styles.input}
        value={text}
        placeholder="Add a todo…"
        onChange={(e) => setText(e.target.value)}
      />
      <button className={styles.button} type="submit">
        Add
      </button>
    </form>
  );
}

