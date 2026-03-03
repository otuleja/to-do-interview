"use client";

import styles from "./TodoStats.module.css";

export function TodoStats(props: {
  stats: { total: number; active: number; completed: number };
  expensiveSummary: number;
  isReady: boolean;
}) {
  const { stats, expensiveSummary, isReady } = props;

  return (
    <aside className={styles.card}>
      <div className={styles.row}>
        <span className={styles.k}>Total</span>
        <span className={styles.v}>{stats.total}</span>
      </div>
      <div className={styles.row}>
        <span className={styles.k}>Active</span>
        <span className={styles.v}>{stats.active}</span>
      </div>
      <div className={styles.row}>
        <span className={styles.k}>Done</span>
        <span className={styles.v}>{stats.completed}</span>
      </div>

      <div className={styles.hr} />

      <div className={styles.row}>
        <span className={styles.k}>Hydrated</span>
        <span className={styles.v}>{String(isReady)}</span>
      </div>
      <div className={styles.row}>
        <span className={styles.k}>SummaryLen</span>
        <span className={styles.v}>{expensiveSummary}</span>
      </div>
    </aside>
  );
}

