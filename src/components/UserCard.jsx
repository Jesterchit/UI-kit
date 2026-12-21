import React from "react";
function UserCard({ user, isFavorite, onFavorite, onDetails }) {
  return (
    <article className="user-card">
      <button
        className={`favorite-button ${isFavorite ? "selected" : ""}`}
        onClick={() => onFavorite(user.id)}
        aria-label={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
        title={isFavorite ? "Убрать из избранного" : "В избранное"}
      >
        {isFavorite ? "★" : "☆"}
      </button>

      <img className="user-avatar" src={user.avatar} alt={user.name} />
      <h3>{user.name}</h3>
      <p className="user-email">{user.email}</p>

      <div className="user-meta">
        <span>{user.age} лет</span>
        <span>{user.country}</span>
      </div>

      <button className="details-button" onClick={() => onDetails(user)}>
        Подробнее
      </button>
    </article>
  );
}

export default UserCard;