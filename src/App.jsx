import { useState } from "react";
import "./App.css";

function App() {
  const [dob, setDob] = useState("");
  const [result, setResult] = useState("");

  const calculateAge = () => {
    if (!dob) {
      setResult("Please select your date of birth.");
      return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;

      const lastMonthDays = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      ).getDate();

      days += lastMonthDays;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setResult(
      `🎉 Your Age is ${years} Years, ${months} Months, ${days} Days`
    );
  };

  return (
    <div className="container">
      <h1>Age Calculator</h1>

      <label>Select Your Date of Birth</label>

      <input
        type="date"
        value={dob}
        onChange={(e) => setDob(e.target.value)}
      />

      <button onClick={calculateAge}>
        Calculate Age
      </button>

      <div className="result">{result}</div>
    </div>
  );
}

export default App;