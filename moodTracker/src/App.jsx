import React, { useState } from "react";
import "./App.css";

function App() {
  const [mood, setMood] = useState("Select your mood 😊");
  const [bgColor, setBgColor] = useState("#ffffff");

  const changeMood = (moodText, color) => {
    setMood(moodText);
    setBgColor(color);
  };

  return (
    <div className="container" style={{ backgroundColor: bgColor }}>
      <h2>Mood Tracker</h2>

      <h3>{mood}</h3>

      <div className="buttons">
        <button onClick={() => changeMood("😊 Happy", "#d4f8d4")}>Happy</button>
        <button onClick={() => changeMood("😢 Sad", "#d4e4ff")}>Sad</button>
        <button onClick={() => changeMood("😡 Angry", "#ffd6d6")}>Angry</button>
        <button onClick={() => changeMood("🤩 Excited", "#fff3c4")}>Excited</button>
      </div>
    </div>
  );
}

export default App;