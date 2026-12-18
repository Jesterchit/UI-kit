import { useState } from "react";

export default function Store() {
  const [count, setCount] = useState(0);

  return (
    <div className="store" id="store">
      <span className="counter">{count}</span>
      <button className="button" onClick={() => setCount(count + 1)}>Увеличить</button>
      <button className="button button-light" onClick={() => setCount(0)}>Сбросить</button>
    </div>
  );
}