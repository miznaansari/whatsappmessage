import { useState } from "react";
import "./App.css";

function App() {
  const [numbers, setNumbers] = useState([]);
  const [message, setMessage] = useState(
    "Follow this link to join my WhatsApp group: https://chat.whatsapp.com/LhDjRq0vOpM04OwqKn00UY"
  );
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleFile = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const jsonData = JSON.parse(event.target.result);
        setNumbers(jsonData);
        setCurrentIndex(0);
      } catch {
        alert("Invalid JSON file");
      }
    };

    reader.readAsText(file);
  };

  const openCurrentChat = () => {
    if (!numbers.length) return;

    const msg = encodeURIComponent(message);
    const phone = numbers[currentIndex].phone;

    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
  };

  const nextUser = () => {
    if (currentIndex < numbers.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      alert("All users completed ✅");
    }
  };

  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>
      <h2>WhatsApp Invite Sender</h2>

      <input type="file" accept=".json" onChange={handleFile} />

      <br /><br />

      <textarea
        rows="3"
        style={{ width: "350px" }}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br /><br />

      <button onClick={openCurrentChat}>
        Open Chat
      </button>

      <button
        onClick={nextUser}
        style={{ marginLeft: 10 }}
      >
        Next User
      </button>

      <p>Total numbers: {numbers.length}</p>
      <p>
        Current: {currentIndex + 1} / {numbers.length}
      </p>

      {numbers[currentIndex] && (
        <p>Sending to: {numbers[currentIndex].phone}</p>
      )}
    </div>
  );
}

export default App;


