import{useState} from 'react' 
import "./index.css"


const App = () => {

  let [hmm, sethmm] = useState("")
  let [aaa, setaaa] = useState("")
  let [userScore, setUserScore] = useState(0)
  let [computerScore, setComputerScore] = useState(0)
  let [whoWins,setwhoWins]=useState("")
  let [rounds,setrounds]=useState(0)
  let [userstreak,setuserstreak]=useState(0)
  let [compstreak,setcompstreak]=useState(0)



  let handleClick = (userMove) => {

    let computerMove = ""
    

    let newUserScore = userScore;
    let newComputerScore = computerScore;


    sethmm(userMove);

    let randomChoice = Math.random();
    if (randomChoice <0.33){
      computerMove = "Rock";
    }else if (randomChoice <0.66){
      computerMove = "Paper";
    }else{
      computerMove = "Scissors";
    }

    if (userMove === computerMove){
      console.log("It's a tie!");
    } else if (userMove === "Rock" && computerMove === "Scissors" ||
        userMove === "Paper" && computerMove === "Rock" ||
        userMove === "Scissors" && computerMove === "Paper") {
      newUserScore++;
    } else {
      newComputerScore++;
    }

    setUserScore(newUserScore);
    setComputerScore(newComputerScore);

    setaaa(computerMove);
  



    if (newUserScore>2){
      setwhoWins("User Wins! hehe")
      setUserScore(0);
      setComputerScore(0)
      setrounds(rounds+=1)
      setuserstreak(userstreak+=1)
      setcompstreak(0)
      
    }
    else if (newComputerScore>2){
      setwhoWins("Computer Wins")
      setUserScore(0);
      setComputerScore(0)
      setrounds(rounds+=1)
      setuserstreak(0)
      setcompstreak(compstreak+=1)


    }
  };
  
  return (
    <div>
      <h1>Computer : User</h1>
      <h2>{aaa}----{hmm}</h2>
      <h3>{computerScore} : {userScore}</h3>
      <button onClick={() => handleClick("Rock")}>🗿</button>
      <button onClick={() => handleClick("Paper")}>📄</button>
      <button onClick={() => handleClick("Scissors")}>✂️</button>
      <button onClick={() => { setUserScore(0); setComputerScore(0); sethmm("");setaaa("");setwhoWins(""),setrounds(0);setcompstreak(0);setuserstreak(0)}}>RESET</button>

      <h3>Rounds--{rounds}</h3>
      <h4>Streak ➡️ Computer : {compstreak}</h4>
      <h4>Streak ➡️ User : {userstreak}</h4>
      <h1>{whoWins}</h1>
    </div>
  )
}

export default App