import { useState } from "react";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");

  const calculate = () => {
    let a = Number(num1);
    let b = Number(num2);

    console.log("Addition:", a + b);
    console.log("Subtraction:", a - b);
    console.log("Multiplication:", a * b);
    console.log("Division:", a / b);
    console.log("Modulus:", a % b);
    console.log("Power:", a ** b);
    console.log("Square root of first number:", Math.sqrt(a));
    console.log("Square root of second number:", Math.sqrt(b));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Console Calculator</h2>

      <input
        type="number"
        placeholder="Enter first number"
        onChange={(e) => setNum1(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Enter second number"
        onChange={(e) => setNum2(e.target.value)}
      />

      <br /><br />

      <button onClick={calculate}>Calculate</button>
    </div>
  );
}

export default App;
