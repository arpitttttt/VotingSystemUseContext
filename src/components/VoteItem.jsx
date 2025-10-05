import { useVote } from "../context/VoteContext";

const VoteItem = ({ nominee, total }) => {
  const { votes, deleteVote } = useVote();

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>{nominee}</h2>
      <p>Total {total}</p>
      {votes
        .filter((v) => v.votedFor === nominee)
        .map((v, i) => (
          <div key={i}>
            <strong>{v.name}</strong>
            <button onClick={() => deleteVote(v.name)}>Delete</button>
          </div>
        ))}
    </div>
  );
};

export default VoteItem;
