import styles from './ErrorMessage.module.css';

interface ErrorMessageProps {
  message: string;
  onDismiss: () => void;
}

export function ErrorMessage({ message, onDismiss }: ErrorMessageProps) {
  return (
    <div className={styles.banner} role="alert">
      <span>{message}</span>
      <button
        className={styles.dismiss}
        onClick={onDismiss}
        aria-label="Cerrar mensaje de error"
      >
        &times;
      </button>
    </div>
  );
}
