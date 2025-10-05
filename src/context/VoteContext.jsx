import { createContext, useState, useContext } from "react";

const VoteContext= createContext()

export const VoteProvider = ({ children}) => {
    const [votes, setVotes] = useState([])
    const [nominees, setNominees] = useState(["Suresh", "Deepank", "Abhik"])

    const addVote =(studentName, votedFor)=>{
        setVotes([...votes, {name: studentName, votedFor}])
    }

    const deleteVote = (name)=>{
        setVotes(votes.filter((v)=>v.name!==name))
    }

    const countVotes = (nominee)=> votes.filter(v=>v.votedFor===nominee).length 

    return (
        <VoteContext.Provider value={{votes, addVote, deleteVote, nominees, countVotes}}>
            {children}
        </VoteContext.Provider>
    )
}   
export const useVote = () => useContext(VoteContext)
 
    
