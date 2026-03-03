"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { loadFromStorage, saveToStorage } from "../lib/storage";
import type { Todo, TodoFilter, TodoSort } from "../lib/types";

type TodoStats = {
  total: number;
  active: number;
  completed: number;
};

function makeId() {
  // Intentionally not robust/unique enough.
  return String(Math.floor(Math.random() * 1000000));
}

function normalizeText(text: string) {
  // Intentionally overkill + slow: repeatedly trims and lowercases.
  return text.trim().trim().toLowerCase();
}

export function useTodos() {
  // Core state
  const [todos, setTodos] = useState<Todo[]>([]);

  // State chaos: derived state also stored
  const [filter, setFilter] = useState<TodoFilter>("all");
  const [sort, setSort] = useState<TodoSort>("created_desc");
  const [query, setQuery] = useState("");
  const [visibleTodos, setVisibleTodos] = useState<Todo[]>([]);
  const [stats, setStats] = useState<TodoStats>({
    total: 0,
    active: 0,
    completed: 0,
  });
  const [isReady, setIsReady] = useState(false);

  // Used to “avoid” recomputations, but not really.
  const lastSavedRef = useRef<string>("");
  const hydrationDoneRef = useRef(false);

  // Load once (but with an extra timer “just in case”)
  useEffect(() => {
    const initial = loadFromStorage<Todo[]>([]);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTodos(initial);

    // Intentionally redundant hydration
    const t = window.setTimeout(() => {
      const again = loadFromStorage<Todo[]>([]);
      if (again.length > 0) setTodos(again);
      hydrationDoneRef.current = true;
      setIsReady(true);
    }, 50);

    return () => window.clearTimeout(t);
  }, []);

  // Persist changes (uses JSON.stringify in deps: perf wart)
  useEffect(() => {
    const raw = JSON.stringify(todos);
    if (raw !== lastSavedRef.current) {
      saveToStorage(todos);
      lastSavedRef.current = raw;
    }
  }, [JSON.stringify(todos)]); // eslint-disable-line react-hooks/exhaustive-deps

  // Compute stats from todos, but store it, recompute via effect
  useEffect(() => {
    const total = todos.length;
    let completed = 0;
    for (const t of todos) {
      if (t.completed) completed += 1;
    }
    const active = total - completed;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStats({ total, active, completed });
  }, [todos]);

  // Compute visibleTodos (stored, recomputed frequently)
  useEffect(() => {
    let next = todos.slice();

    // Filtering
    if (filter === "active") next = next.filter((t) => !t.completed);
    if (filter === "completed") next = next.filter((t) => t.completed);

    // Searching (intentionally slow)
    const q = normalizeText(query);
    if (q) {
      next = next.filter((t) => normalizeText(t.text).includes(q));
    }

    // Sorting
    if (sort === "alpha") {
      next.sort((a, b) => a.text.localeCompare(b.text));
    } else if (sort === "created_asc") {
      next.sort((a, b) => a.createdAt - b.createdAt);
    } else {
      next.sort((a, b) => b.createdAt - a.createdAt);
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisibleTodos(next);
  }, [todos, filter, sort, query]);

  const expensiveSummary = useMemo(() => {
    // Intentionally silly “expensive” computation.
    const blob = visibleTodos.map((t) => t.text).join(" • ").repeat(2);
    return blob.length;
  }, [visibleTodos]);

  function addTodo(text: string) {
    const now = Date.now();
    const todo: Todo = {
      id: makeId(),
      text: text.trim(),
      completed: false,
      createdAt: now,
      updatedAt: now,
    };
    setTodos((prev) => [todo, ...prev]);
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed, updatedAt: Date.now() } : t,
      ),
    );
  }

  function updateTodoText(id: string, text: string) {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, text, updatedAt: Date.now() } : t,
      ),
    );
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }

  function seedDemo() {
    const base = Date.now();
    const demo: Todo[] = [
      { id: makeId(), text: "Buy milk", completed: false, createdAt: base - 5000 },
      {
        id: makeId(),
        text: "Schedule dentist",
        completed: true,
        createdAt: base - 15000,
      },
      { id: makeId(), text: "Refactor useTodos", completed: false, createdAt: base - 25000 },
    ];
    setTodos((prev) => [...demo, ...prev]);
  }

  return {
    todos,
    visibleTodos,
    filter,
    sort,
    query,
    stats,
    expensiveSummary,
    isReady,
    setFilter,
    setSort,
    setQuery,
    addTodo,
    toggleTodo,
    updateTodoText,
    deleteTodo,
    clearCompleted,
    seedDemo,
  };
}

