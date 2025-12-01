import { useState } from "react";

export default function App() {
  const [turn, setTurn] = useState("P1");
  const [p1Pos, setP1Pos] = useState(0);
  const [p2Pos, setP2Pos] = useState(0);

  const snakes = {
    14: 4,
    31: 9,
    47: 25,
    62: 19,
    88: 53,
  };

  const ladders = {
    3: 22,
    8: 26,
    20: 38,
    27: 56,
    50: 91,
    72: 84,
  };

  const rollDice = () => {
    const dice = Math.floor(Math.random() * 6) + 1;

    if (turn === "P1") {
      let pos = p1Pos + dice;
      if (pos <= 100) {
        if (snakes[pos]) pos = snakes[pos];
        if (ladders[pos]) pos = ladders[pos];
        setP1Pos(pos);
      }
      setTurn("P2");
    } else {
      let pos = p2Pos + dice;
      if (pos <= 100) {
        if (snakes[pos]) pos = snakes[pos];
        if (ladders[pos]) pos = ladders[pos];
        setP2Pos(pos);
      }
      setTurn("P1");
    }
  };

  const reset = () => {
    setTurn("P1");
    setP1Pos(0);
    setP2Pos(0);
  };

  return (
    <div className="container">
      {/* INLINE CSS */}
      <style>{`
        .container {
          width: 400px;
          margin: 40px auto;
          text-align: center;
          font-family: Arial, sans-serif;
        }

        h1 {
          margin-bottom: 10px;
        }

        p {
          margin-bottom: 15px;
          color: #444;
        }

        .players {
          margin-bottom: 20px;
          font-size: 18px;
          display: flex;
          justify-content: space-around;
        }

        .turn {
          margin-bottom: 20px;
          font-size: 20px;
          font-weight: bold;
          color: darkblue;
        }

        button {
          padding: 10px 16px;
          margin: 8px;
          cursor: pointer;
          border: none;
          background: #333;
          color: white;
          border-radius: 5px;
        }

        button:hover {
          opacity: 0.85;
        }

      `}</style>

      
      <h1>Snake & Ladders</h1>

       
      <p>Exact 100 is required to win. Land on a ladder to climb up, a snake to slide down.</p>

       
      <div className="players">
        <span>P1: {p1Pos}</span>
        <span>P2: {p2Pos}</span>
      </div>

       
      <div className="turn">Turn: {turn}</div>

       
      <button onClick={rollDice}>Roll Dice</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
