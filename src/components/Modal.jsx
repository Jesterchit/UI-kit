export default function Modal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Закрыть">×</button>
        <h3 id="modal-title">Модальное окно</h3>
        <p>Это пример простого всплывающего окна.</p>
        <button className="button" onClick={onClose}>Закрыть</button>
      </div>
    </div>
  );
}