import React, { useMemo, useState } from "react";
import { users } from "./data/users.js";
import Button from "./components/Button.jsx";
import Form from "./components/Form.jsx";
import Modal from "./components/Modal.jsx";
import Pagination from "./components/Pagination.jsx";
import UserCard from "./components/UserCard.jsx";

const USERS_PER_PAGE = 6;

function App() {
  const [activePage, setActivePage] = useState("users");
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("Все");
  const [country, setCountry] = useState("Все");
  const [sortOrder, setSortOrder] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const [favoriteIds, setFavoriteIds] = useState([]);

  const countries = [...new Set(users.map((user) => user.country))];

  const filteredUsers = useMemo(() => {
    let result = users.filter((user) => {
      const searchText = search.toLowerCase();
      const matchesSearch =
        user.name.toLowerCase().includes(searchText) ||
        user.email.toLowerCase().includes(searchText);
      const matchesGender = gender === "Все" || user.gender === gender;
      const matchesCountry = country === "Все" || user.country === country;

      return matchesSearch && matchesGender && matchesCountry;
    });

    if (activePage === "favorites") {
      result = result.filter((user) => favoriteIds.includes(user.id));
    }

    if (sortOrder === "young") {
      result = [...result].sort((a, b) => a.age - b.age);
    } else if (sortOrder === "old") {
      result = [...result].sort((a, b) => b.age - a.age);
    }

    return result;
  }, [search, gender, country, sortOrder, activePage, favoriteIds]);

  const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);
  const visibleUsers = filteredUsers.slice(
    (currentPage - 1) * USERS_PER_PAGE,
    currentPage * USERS_PER_PAGE
  );

  function toggleFavorite(userId) {
    setFavoriteIds((current) =>
      current.includes(userId)
        ? current.filter((id) => id !== userId)
        : [...current, userId]
    );
  }

  function resetFilters() {
    setSearch("");
    setGender("Все");
    setCountry("Все");
    setSortOrder("default");
    setCurrentPage(1);
  }

  function changePage(page) {
    setCurrentPage(page);
  }

  function changeSection(section) {
    setActivePage(section);
    setCurrentPage(1);
  }

  function handleSearchChange(value) {
    setSearch(value);
    setCurrentPage(1);
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">●</span>
          <span>Users</span>
        </div>

        <nav className="side-nav">
          <button
            className={activePage === "users" ? "nav-link active" : "nav-link"}
            onClick={() => changeSection("users")}
          >
            <span>▦</span> Пользователи
          </button>
          <button
            className={activePage === "favorites" ? "nav-link active" : "nav-link"}
            onClick={() => changeSection("favorites")}
          >
            <span>♡</span> Избранное
            <small>{favoriteIds.length}</small>
          </button>
        </nav>
      </aside>

      <main className="main-content">
        <header className="page-header">
          <div>
            <h1>{activePage === "users" ? "Пользователи" : "Избранное"}</h1>
            <p>Просматривайте пользовательскую базу</p>
          </div>
          <div className="user-count">
            {filteredUsers.length} пользователей
          </div>
        </header>

        <section className="toolbar">
          <Form
            value={search}
            onChange={handleSearchChange}
            onSubmit={() => setCurrentPage(1)}
          />

          <select
            className="select-control"
            value={gender}
            onChange={(event) => {
              setGender(event.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="Все">Все полы</option>
            <option value="Мужской">Мужской</option>
            <option value="Женский">Женский</option>
          </select>

          <select
            className="select-control"
            value={country}
            onChange={(event) => {
              setCountry(event.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="Все">Все страны</option>
            {countries.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select
            className="select-control sort-control"
            value={sortOrder}
            onChange={(event) => {
              setSortOrder(event.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="default">Без сортировки</option>
            <option value="young">Сначала младше</option>
            <option value="old">Сначала старше</option>
          </select>

          <Button variant="secondary" onClick={resetFilters}>
            Сбросить
          </Button>
        </section>

        {visibleUsers.length > 0 ? (
          <section className="users-grid">
            {visibleUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                isFavorite={favoriteIds.includes(user.id)}
                onFavorite={toggleFavorite}
                onDetails={setSelectedUser}
              />
            ))}
          </section>
        ) : (
          <div className="empty-state">
            <h2>Пользователи не найдены</h2>
            <p>Измени параметры поиска или сбрось фильтры.</p>
            <Button onClick={resetFilters}>Сбросить фильтры</Button>
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onChange={changePage}
        />
      </main>

      <Modal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  );
}

export default App;