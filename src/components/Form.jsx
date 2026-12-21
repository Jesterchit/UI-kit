import React from "react";
import Input from "./Input.jsx";
import Button from "./Button.jsx";

function Form({ value, onChange, onSubmit }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <Input
        value={value}
        onChange={onChange}
        placeholder="Поиск по имени или email..."
      />
      <Button type="submit">Найти</Button>
    </form>
  );
}

export default Form;