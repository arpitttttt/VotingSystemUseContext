import { useState } from "react";
import { VoteProvider, useVote } from "./context/VoteContext.jsx";
import VoteList from "./components/VoteList.jsx";
import VoteForm from "./components/VoteForm.jsx";

function MainApp() {
  const [showForm, setShowForm] = useState(false);
  const { votes } = useVote();

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Class Monitor Vote</h1>
      <p>Total Votes: {votes.length}</p>
      <button onClick={() => setShowForm(true)}>Add New Vote</button>

      {showForm && <VoteForm onClose={() => setShowForm(false)} />}
      <VoteList />
    </div>
  );
}

function App() {
  return (
    <VoteProvider>
      <MainApp />
    </VoteProvider>
  );
}

export default App;
