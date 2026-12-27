import { useState } from "react";
import Modal from "./Modal";

export default function ModalExample() {
  const [modal, setModal] = useState("");
  return (
    <div>
      <h2>Reusable Modal Component</h2>
      <p>Open the same reusable modal with different title and message props.</p>
      <button onClick={() => setModal("welcome")}>Open Welcome Modal</button>
      <button onClick={() => setModal("help")}>Open Help Modal</button>
      <Modal isOpen={modal !== ""} 
        title={modal === "welcome" ? "Welcome" : "Help"} 
        message={modal === "welcome" ? "Welcome to the React assignment!" : "This is a reusable modal component."} 
        onClose={() => setModal("")} 
      />
    </div>
  );
}