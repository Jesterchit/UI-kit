export default function Pagination({ page, onChange }) {
  return (
    <div className="pagination">
      <button className="page-button" disabled={page === 1} onClick={() => onChange(page - 1)}>Назад</button>
      {[1, 2, 3, 4, 5].map((number) => (
        <button
          key={number}
          className={`page-button ${page === number ? "active" : ""}`}
          onClick={() => onChange(number)}
        >
          {number}
        </button>
      ))}
      <button className="page-button" disabled={page === 5} onClick={() => onChange(page + 1)}>Далее</button>
    </div>
  );
}