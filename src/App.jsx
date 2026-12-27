import ModalExample from "./components/Modal/ModalExample";
import "./App.css";

export default function App() {
  return (
    <>
      <header className="app-header">
        <h1>Reusable Modal</h1>
        <p>Reusable modal dialog driven by props</p>
      </header>
      <main className="page">
        <ModalExample />
      </main>
    </>
  );
}
