import React from "react";
function Modal({ user, onClose }) {
  if (!user) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Закрыть">
          ×
        </button>

        <div className="modal-profile">
          <img className="modal-avatar" src={user.avatar} alt={user.name} />
          <div className="modal-info">
            <h2 id="modal-title">{user.name}</h2>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            <p>{user.age} лет · {user.gender}</p>
            <p>{user.city}, {user.country}</p>
            <p>{user.company}</p>
            <p className="modal-about">{user.about}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Modal;