// src/components/LoadingSkeleton.jsx
import styles from "./LoadingSkeleton.module.css";

function SkeletonCard() {
  return (
    <div className={styles.card}>
      <div className={`${styles.skel} ${styles.image}`} />
      <div className={`${styles.skel} ${styles.lineShort}`} />
      <div className={`${styles.skel} ${styles.lineLong}`} />
      <div className={`${styles.skel} ${styles.lineMed}`} />
      <div className={`${styles.skel} ${styles.linePrice}`} />
    </div>
  );
}

export default function LoadingSkeleton({ count = 10 }) {
  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    </div>
  );
}
