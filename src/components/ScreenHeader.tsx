import styles from '../styles/screen.module.css';

export default function ScreenHeader({ label, onClose }: { label: string; onClose: () => void }) {
  return (
    <div className={styles.header}>
      {label}
      <button type="button" className={styles.close} onClick={onClose} aria-label={`Close ${label}`}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="m3 3 10 10M13 3 3 13" />
        </svg>
      </button>
    </div>
  );
}
