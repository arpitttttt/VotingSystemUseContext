import { useVote } from "../context/VoteContext";
import VoteItem from "./VoteItem";

const VoteList = () => {
  const { nominees, countVotes } = useVote();

  return (
    <div>
      {nominees.map((n, index) => (
        <VoteItem key={index} nominee={n} total={countVotes(n)} />
      ))}
    </div>
  );
};

export default VoteList;
