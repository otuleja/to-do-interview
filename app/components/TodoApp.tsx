"use client";

import styles from "./TodoApp.module.css";
import { useTodos } from "../hooks/useTodos";
import { TodoComposer } from "./TodoComposer";
import { TodoFilters } from "./TodoFilters";
import { TodoList } from "./TodoList";
import { TodoStats } from "./TodoStats";

export function TodoApp() {
  const todosApi = useTodos();

  return (
    <section className={styles.shell}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Flawed Todos</h1>
          <p className={styles.subtitle}>
            Functional on purpose, messy on purpose.
          </p>
        </div>
        <TodoStats
          stats={todosApi.stats}
          expensiveSummary={todosApi.expensiveSummary}
          isReady={todosApi.isReady}
        />
      </header>

      <TodoComposer onAdd={todosApi.addTodo} />

      <TodoFilters
        filter={todosApi.filter}
        sort={todosApi.sort}
        query={todosApi.query}
        onFilterChange={todosApi.setFilter}
        onSortChange={todosApi.setSort}
        onQueryChange={todosApi.setQuery}
        onClearCompleted={todosApi.clearCompleted}
        onSeedDemo={todosApi.seedDemo}
      />

      <TodoList
        todos={todosApi.visibleTodos}
        onToggle={todosApi.toggleTodo}
        onDelete={todosApi.deleteTodo}
        onUpdateText={todosApi.updateTodoText}
      />
    </section>
  );
}

