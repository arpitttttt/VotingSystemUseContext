import { useState } from "react";
import { useVote } from "../context/VoteContext";

const VoteForm = ({ onClose }) => {
  const [name, setName] = useState("");
  const [selected, setSelected] = useState("Suresh");
  const { addVote, nominees } = useVote();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert("Please enter your name");
    addVote(name, selected);
    setName("");
    onClose();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.form}>
        <form onSubmit={handleSubmit}>
          <label>Student Name:</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
          <label>Choose Monitor:</label>
          <select value={selected} onChange={(e) => setSelected(e.target.value)}>
            {nominees.map((n, i) => (
              <option key={i} value={n}>{n}</option>
            ))}
          </select>
          <button type="submit">Vote</button>
          <button type="button" onClick={onClose}>X</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  form: {
    background: "white",
    padding: "20px",
    borderRadius: "8px"
  }
};

export default VoteForm;
