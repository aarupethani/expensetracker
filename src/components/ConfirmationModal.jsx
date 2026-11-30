
import "../styles/ConfirmationModal.css";
import { useTheme } from "../context/ThemeContext";

function ConfirmationModal({
  title = "Confirm Action",
  message,
  confirmText = "Confirm",
  cancleText = "Cancle",
  onConfirm,
  onCancel,
}) {
  const { theme } = useTheme();

  return (
    <div className="confirmation-overlay" onClick={onCancel}>
      <div
        className={`confirmation-modal ${theme}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmation-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="confirmation-title">{title}</h2>
        <p>{message}</p>

        <div className="confirmation-buttons">
          <button
            type="button"
            className="confirmation-cancle"
            onClick={onCancel}
          >
            {cancleText}
          </button>

          <button
            type="button"
            className="confirmation-delete"
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationModal;
