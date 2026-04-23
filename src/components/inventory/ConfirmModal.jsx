export default function ConfirmModal({
  isOpen,
  title = "Підтвердження",
  message = "Ви впевнені?",
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h3>{title}</h3>
        <p>{message}</p>

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onCancel}>
            Скасувати
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            Видалити
          </button>
        </div>
      </div>
    </div>
  );
}