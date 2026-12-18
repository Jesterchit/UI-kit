export default function Button({ children, type = "button", onClick }) {
  return <button className="button" type={type} onClick={onClick}>{children}</button>;
}