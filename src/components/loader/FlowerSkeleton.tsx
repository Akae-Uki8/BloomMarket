import styles from "./FlowerSkeleton.module.css";

interface Props {
  count?: number;
}

export default function FlowerSkeleton({ count = 6 }: Props) {
  return (
    <div className={styles.grid}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={styles.card} aria-hidden="true">
          <div className={styles.image} />
          <div className={styles.line} />
          <div className={styles.lineShort} />
          <div className={styles.lineMedium} />
        </div>
      ))}
    </div>
  );
}
