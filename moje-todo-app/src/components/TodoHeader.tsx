import styles from './TodoHeader.module.css';

interface TodoHeaderProps {
  celkem: number;
  hotovo: number;
  aktivni: number;
  procent: number;
}

export default function TodoHeader({
  celkem,
  hotovo,
  aktivni,
  procent,
}: TodoHeaderProps) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>
        📝 Moje úkoly
        <span className={styles.count}>
          {hotovo}/{celkem} hotovo
        </span>
      </h1>
      <p className={styles.stats}>
        Aktivní: <strong>{aktivni}</strong> · Dokončené: <strong>{hotovo}</strong>
      </p>
      <div className={styles.progressTrack} aria-hidden>
        <div className={styles.progressFill} style={{ width: `${procent}%` }} />
      </div>
      <p className={styles.progressLabel}>Postup: {procent} %</p>
    </header>
  );
}
