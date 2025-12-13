import "./App.css";
import React, { useState } from "react";
function App() {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");

  let calcBmi = (e) => {
    e.preventDefault();
    if (weight == 0 || height == 0) {
      alert("Please enter a valid height and weight");
    } else {
      let bmi = weight / (height * height);
      setBmi(bmi.toFixed(1));
      if (bmi < 18.5) {
        setMessage("You are under weight");
      } else if (bmi >= 18.5 && bmi <= 24.9) {
        setMessage("You are normal weight person");
      } else if (bmi > 24.9 && bmi <= 29.9) {
        setMessage("Your are over weight");
      } else {
        setMessage("You are overweight");
      }
    }
  };

  let reload = () => {
    window.location.reload();
  };

  return (
    <div className="App">
      <div className="container">
        <h2>BMI Calculator</h2>
        <form action="" onSubmit={calcBmi}>
          <div>
            <label htmlFor="">Weight (lbs) : </label>
            <input
              type="text"
              placeholder="Enter Weight Value"
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="">Height (inc) : </label>
            <input
              type="text"
              placeholder="Enter Height Value"
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>
          <div className="buttonDiv">
            <button className="btn submit" type="submit">
              Submit
            </button>
            &nbsp; &nbsp; &nbsp; &nbsp;
            <button className="btn btn-outline" onClick={reload}>
              Reload
            </button>
          </div>
          <div className="center">
            <h3>Your BMI is : {bmi}</h3>
            <p>{message}</p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
