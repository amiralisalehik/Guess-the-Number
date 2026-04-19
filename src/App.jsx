import { useEffect, useState } from "react";
// import "./App.css";

function App() {
  const [targetNumber, setTargetNumber] = useState(null);
  const [userGuess, setUserGuess] = useState();
  const [message, setMessage] = useState(null);
  const [attemps, setAttemps] = useState(0);
  const [isover, setIsOver] = useState(false);
  console.log("targetNumber is", targetNumber);
  useEffect(() => {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    setTargetNumber(randomNumber);
  }, []);

  function resetGame() {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    setTargetNumber(randomNumber);
    setAttemps(0);
    setMessage("");
    setIsOver(false);
    setUserGuess("");
  }

  function handleguess(e) {
    e.preventDefault();
    if (isover) {
      resetGame();
      return;
    }

    //invalid input
    if (userGuess === "" || userGuess === null || userGuess === undefined) {
      return;
    }
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
      setMessage("Enter a Number Betwen 1 & 100");
      return;
    }

    const Guess = Number(userGuess);
    setAttemps(attemps + 1);

    if (Guess === targetNumber) {
      setMessage("Yes, You win!");
      setIsOver(true);
    }
    if (Guess > targetNumber) {
      setMessage("No! Number is lower");
    }
    if (Guess < targetNumber) {
      setMessage("No! Number is Higher");
    }
  }

  return (
    <>
      <div className="container">
        {userGuess ? (
          <h1>Is The Number {userGuess} ? </h1>
        ) : (
          <h1>Guess The Number</h1>
        )}
        <form onSubmit={handleguess}>
          <input
            value={userGuess}
            placeholder="Enter Number"
            min="1"
            max="100"
            onChange={(e) => setUserGuess(e.target.value)}
          ></input>

          {isover ? (
            <button
              style={{ backgroundColor: "#166534" }}
              type="button"
              onClick={resetGame}
            >
              Reset Game
            </button>
          ) : (
            <button type="submit">guess</button>
          )}
        </form>

        {message? (<p className="message">{message}</p>):(<></>)}

        <div className="atemps">
          <p>number of atemps</p>
          <span>{attemps}</span>
        </div>
      </div>
    </>
  );
}

export default App;
