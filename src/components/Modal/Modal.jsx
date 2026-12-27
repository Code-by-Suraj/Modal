export default function Modal({ isOpen, title, message, onClose }) {
  if (!isOpen) return null;
  return (
    <div onClick={onClose}>
      <div>
        <h2>{title}</h2>
        <p>{message}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}