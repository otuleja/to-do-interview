"use client";

import styles from "./TodoFilters.module.css";
import type { TodoFilter, TodoSort } from "../lib/types";

export function TodoFilters(props: {
  filter: TodoFilter;
  sort: TodoSort;
  query: string;
  onFilterChange: (f: TodoFilter) => void;
  onSortChange: (s: TodoSort) => void;
  onQueryChange: (q: string) => void;
  onClearCompleted: () => void;
  onSeedDemo: () => void;
}) {
  const {
    filter,
    sort,
    query,
    onFilterChange,
    onSortChange,
    onQueryChange,
    onClearCompleted,
    onSeedDemo,
  } = props;

  return (
    <div className={styles.row}>
      <div className={styles.group}>
        <label className={styles.label}>
          Filter
          <select
            className={styles.select}
            value={filter}
            onChange={(e) => onFilterChange(e.target.value as TodoFilter)}
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </label>

        <label className={styles.label}>
          Sort
          <select
            className={styles.select}
            value={sort}
            onChange={(e) => onSortChange(e.target.value as TodoSort)}
          >
            <option value="created_desc">Created (newest)</option>
            <option value="created_asc">Created (oldest)</option>
            <option value="alpha">Alphabetical</option>
          </select>
        </label>
      </div>

      <div className={styles.group}>
        <input
          className={styles.search}
          value={query}
          placeholder="Search…"
          onChange={(e) => onQueryChange(e.target.value)}
        />

        <button className={styles.ghost} type="button" onClick={onClearCompleted}>
          Clear completed
        </button>
        <button className={styles.ghost} type="button" onClick={onSeedDemo}>
          Seed demo
        </button>
      </div>
    </div>
  );
}

