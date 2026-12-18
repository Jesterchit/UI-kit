import React from "react";
import { useState } from "react";
import Form from "./components/Form.jsx";
import Pagination from "./components/Pagination.jsx";
import Modal from "./components/Modal.jsx";
import Route from "./components/Route.jsx";
import Map from "./components/Map.jsx";
import Store from "./components/Store.jsx";

function Section({ number, title, children }) {
  return (
    <section className="section">
      <div className="section-heading">
        <span className="number">{number}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

export default function App() {
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="container">
      <header className="header">
        <div className="eyebrow">REACT</div>
        <h1>UI Kit</h1>
        <p>библиотека простых элементов интерфейса.</p>
      </header>

      <Section number="1" title="Form">
        <p className="description">Форма состоит из поля ввода (Input) и кнопки (Button).</p>
        <Form />
      </Section>

      <Section number="2" title="Pagination">
        <p className="description">Переключение между страницами.</p>
        <Pagination page={page} onChange={setPage} />
        <p className="hint">Текущая страница: {page}</p>
      </Section>

      <Section number="3" title="Modal">
        <p className="description">Модальное окно открывается поверх страницы.</p>
        <button className="button" onClick={() => setModalOpen(true)}>Открыть окно</button>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} />
      </Section>

      <Section number="4" title="Route">
        <p className="description">Пример простых ссылок для перехода между разделами.</p>
        <Route />
      </Section>

      <Section number="5" title="Map">
        <p className="description">Упрощённый макет карты с отметкой места.</p>
        <Map />
      </Section>

      <Section number="6" title="Store">
        <p className="description">Хранение состояния: счётчик меняется при нажатии на кнопки.</p>
        <Store />
      </Section>

      <footer>UI Kit · React</footer>
    </main>
  );
}