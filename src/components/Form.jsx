import { useState } from "react";
import Input from "./Input.jsx";
import Button from "./Button.jsx";

export default function Form() {
  const [value, setValue] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(value.trim() ? `Вы отправили: ${value}` : "Сначала введите текст.");
  }

  return (
    <div className="demo-card">
      <form className="form" onSubmit={handleSubmit}>
        <Input value={value} onChange={setValue} placeholder="Ваше имя" />
        <Button type="submit">Отправить</Button>
      </form>
      {message && <p className="hint" role="status">{message}</p>}
    </div>
  );
}