export default function Input({ value, onChange, placeholder = "Введите текст..." }) {
  return (
    <input
      className="input"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
    />
  );
}