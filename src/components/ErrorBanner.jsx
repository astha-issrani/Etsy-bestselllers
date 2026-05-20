// src/components/ErrorBanner.jsx

import styles from "./ErrorBanner.module.css";

export default function ErrorBanner({ message, onDismiss }) {
  return (
    <div className={styles.banner}>
      <div className={styles.inner}>
        <span className={styles.icon}>✕</span>
        <div>
          <p className={styles.title}>Error fetching data</p>
          <p className={styles.message}>{message}</p>
        </div>
      </div>
      <button className={styles.dismiss} onClick={onDismiss}>
        Try again
      </button>
    </div>
  );
}
