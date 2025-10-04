import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    const isText = isNaN(parseFloat(display)) && display !== ""; // true if display is text like "Error" or your name
    const isNumber = /^[0-9]$/.test(value); // true only if clicked button is a single digit

    if (value === "C") {
      setDisplay("");
    } else if (value === "=") {
      try {
        setDisplay(eval(display.replace(/÷/g, "/")).toString());
      } catch {
        setDisplay("Error");
      }
    } else if (value === "MUSNGI") {
      setDisplay("Bern Ricel Musngi");
    } else {
      if (isText) {
        if (isNumber) {
          // Only numbers reset the display
          setDisplay(value);
        } else {
          // Ignore operators if display is a text
          return;
        }
      } else {
        setDisplay(display + value);
      }
    }
  };

  const buttons = [
    "7",
    "8",
    "9",
    "÷",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "C",
    "0",
    "=",
    "+",
  ];

  return (
    <div className="calculator-container">
      <h2>Calculator of Bern Ricel Musngi - IT3A</h2>
      <div className="calculator">
        <div className="display">{display || "0"}</div>
        <div className="buttons">
          {buttons.map((btn, index) => {
            let className = "";
            if (btn === "=") className = "equals-btn";
            if (btn === "C") className = "clear-btn";

            return (
              <button
                key={index}
                className={className}
                onClick={() => handleClick(btn)}
              >
                {btn}
              </button>
            );
          })}
        </div>

        <button className="surname-btn" onClick={() => handleClick("MUSNGI")}>
          MUSNGI
        </button>
      </div>
    </div>
  );
}

export default App;
