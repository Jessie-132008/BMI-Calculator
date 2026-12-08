# BMI-Calculator
# Ex06 BMI Calculator
## Date:08/12/2026

## AIM
To create a BMI calculator using React Router 

## ALGORITHM
### STEP 1 State Initialization
Manage the current page (Home or Calculator) using React Router.

### STEP 2 User Input
Accept weight and height inputs from the user.

### STEP 3 BMI Calculation
Calculate the BMI based on user input.

### STEP 4 Categorization
Classify the BMI result into categories (Underweight, Normal weight, Overweight, Obesity).

### STEP 5 Navigation
Navigate between pages using React Router.

## PROGRAM

main.jsx:

```

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

```

App.css:
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #E8EBD9;
  color: #171B12;
}

/* NAVBAR */

.navbar {
  background: #171B12;
  color: white;
  padding: 20px 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  color: white;
  font-size: 30px;
  font-weight: bold;
  text-decoration: none;
}

.logo span {
  color: #A3B18A;
}

.nav-links {
  display: flex;
  gap: 30px;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-size: 16px;
}

.nav-links a:hover {
  color: #A3B18A;
}

/* HOME PAGE */

.home {
  min-height: 85vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
}

.home-content {
  max-width: 800px;
  text-align: center;
}

.tagline {
  display: inline-block;
  background: #DDE3CA;
  color: #606C38;
  padding: 9px 18px;
  border-radius: 25px;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 2px;
}

.home h1 {
  font-size: 52px;
  line-height: 1.2;
  margin: 25px 0;
  color: #171B12;
}

.home h1 span {
  color: #606C38;
}

.home-content > p {
  font-size: 17px;
  color: #626858;
  line-height: 1.8;
  max-width: 600px;
  margin: 0 auto 35px;
}

.start-btn {
  display: inline-block;
  background: #606C38;
  color: white;
  padding: 16px 30px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  transition: 0.3s;
}

.start-btn:hover {
  background: #414A24;
  transform: translateY(-3px);
}

/* HOME INFORMATION */

.home-info {
  display: flex;
  justify-content: center;
  gap: 65px;
  margin-top: 75px;
}

.home-info h2 {
  color: #606C38;
  font-size: 27px;
  margin-bottom: 8px;
}

.home-info p {
  color: #626858;
  font-size: 14px;
}

/* CALCULATOR PAGE */

.calculator-page {
  min-height: 85vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 45px 15px;
}

.calculator {
  width: 430px;
  max-width: 100%;
  background: white;
  padding: 35px;
  border-radius: 18px;
  box-shadow: 0 10px 35px rgba(23, 27, 18, 0.12);
}

.calculator .tagline {
  display: table;
  margin: auto;
}

.calculator h1 {
  text-align: center;
  font-size: 30px;
  margin-top: 18px;
  color: #171B12;
}

.subtitle {
  text-align: center;
  color: #777;
  font-size: 14px;
  margin: 12px 0 30px;
}

/* GENDER SELECTION */

.calculator label {
  display: block;
  font-weight: bold;
  margin: 18px 0 10px;
  color: #171B12;
}

.gender-options {
  display: flex;
  gap: 15px;
}

.gender-btn {
  flex: 1;
  background: #F0F2E8;
  color: #171B12;
  border: 2px solid #DDE3CA;
  border-radius: 10px;
  padding: 15px;
  cursor: pointer;
  font-size: 16px;
  transition: 0.3s;
}

.gender-btn:hover {
  border-color: #606C38;
}

.gender-btn.selected {
  background: #606C38;
  border-color: #606C38;
  color: white;
}

.gender-icon {
  display: block;
  font-size: 27px;
  margin-bottom: 5px;
}

/* INPUT FIELDS */

.calculator input {
  width: 100%;
  padding: 14px;
  border: 1px solid #C8CFB5;
  border-radius: 8px;
  background: #F7F8F3;
  outline: none;
  font-size: 15px;
  color: #171B12;
}

.calculator input:focus {
  border: 2px solid #606C38;
}

/* CALCULATE BUTTON */

.calculate-btn {
  width: 100%;
  background: #606C38;
  color: white;
  border: none;
  padding: 15px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 25px;
}

.calculate-btn:hover {
  background: #414A24;
}

/* RESET BUTTON */

.reset-btn {
  width: 100%;
  background: #171B12;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;
  margin-top: 12px;
}

.reset-btn:hover {
  background: #414A24;
}

/* RESULT */

.result {
  text-align: center;
  margin-top: 25px;
  padding: 22px;
  background: #E8EBD9;
  border-radius: 12px;
}

.result p {
  color: #626858;
  font-size: 14px;
}

.result h2 {
  color: #606C38;
  font-size: 42px;
  margin: 12px 0;
}

.result h3 {
  color: #171B12;
  font-size: 20px;
}

.result .result-note {
  font-size: 12px;
  margin-top: 12px;
  line-height: 1.5;
}

/* FOOTER */

footer {
  background: #171B12;
  color: #A3B18A;
  text-align: center;
  padding: 20px;
  font-size: 13px;
}

/* RESPONSIVE DESIGN */

@media (max-width: 600px) {

  .navbar {
    padding: 18px 20px;
  }

  .logo {
    font-size: 24px;
  }

  .nav-links {
    gap: 15px;
  }

  .nav-links a {
    font-size: 14px;
  }

  .home h1 {
    font-size: 36px;
  }

  .home-info {
    gap: 25px;
  }

  .home-info p {
    font-size: 11px;
  }

  .calculator {
    padding: 25px 20px;
  }
}

```

App.jsx:

```

import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <div className="home-content">
        <span className="tagline">YOUR HEALTH MATTERS</span>

        <h1>
          Know Your Body.
          <br />
          <span>Know Your BMI.</span>
        </h1>

        <p>
          Calculate your Body Mass Index easily.
          Enter your height and weight to understand
          your BMI category.
        </p>

        <Link to="/calculator" className="start-btn">
          Calculate Your BMI →
        </Link>

        <div className="home-info">
          <div>
            <h2>01</h2>
            <p>Select Gender</p>
          </div>

          <div>
            <h2>02</h2>
            <p>Enter Details</p>
          </div>

          <div>
            <h2>03</h2>
            <p>Get Results</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Calculator() {
  const [gender, setGender] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  function calculateBMI() {
    if (!gender || !weight || !height) {
      alert("Please select gender and enter all details.");
      return;
    }

    if (Number(weight) <= 0 || Number(height) <= 0) {
      alert("Please enter valid weight and height.");
      return;
    }

    const heightInMeters = Number(height) / 100;

    const result =
      Number(weight) / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(2));

    if (result < 18.5) {
      setCategory("Underweight");
    } else if (result < 25) {
      setCategory("Normal Weight");
    } else if (result < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obesity");
    }
  }

  function resetCalculator() {
    setGender("");
    setWeight("");
    setHeight("");
    setBmi(null);
    setCategory("");
  }

  return (
    <div className="calculator-page">

      <div className="calculator">

        <span className="tagline">HEALTH CHECK</span>

        <h1>BMI Calculator</h1>

        <p className="subtitle">
          Enter your details to calculate your BMI
        </p>

        <label>Select Your Gender</label>

        <div className="gender-options">

          <button
            type="button"
            className={gender === "Male" ? "gender-btn selected" : "gender-btn"}
            onClick={() => {
              setGender("Male");
              setBmi(null);
            }}
          >
            <span className="gender-icon">♂</span>
            Male
          </button>

          <button
            type="button"
            className={gender === "Female" ? "gender-btn selected" : "gender-btn"}
            onClick={() => {
              setGender("Female");
              setBmi(null);
            }}
          >
            <span className="gender-icon">♀</span>
            Female
          </button>

        </div>

        <label>Weight (kg)</label>

        <input
          type="number"
          placeholder="Enter your weight"
          value={weight}
          onChange={(e) => {
            setWeight(e.target.value);
            setBmi(null);
          }}
        />

        <label>Height (cm)</label>

        <input
          type="number"
          placeholder="Enter your height"
          value={height}
          onChange={(e) => {
            setHeight(e.target.value);
            setBmi(null);
          }}
        />

        <button
          className="calculate-btn"
          onClick={calculateBMI}
        >
          Calculate BMI
        </button>

        <button
          className="reset-btn"
          onClick={resetCalculator}
        >
          Reset
        </button>

        {bmi !== null && (
          <div className="result">

            <p>{gender} BMI Result</p>

            <h2>{bmi}</h2>

            <h3>{category}</h3>

            <p className="result-note">
              This is a general adult BMI screening result.
            </p>

          </div>
        )}

      </div>

    </div>
  );
}

function App() {
  return (
    <div>

      <nav className="navbar">

        <Link to="/" className="logo">
          BMI<span>.</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/calculator">Calculator</Link>
        </div>

      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calculator" element={<Calculator />} />
      </Routes>

      <footer>
        <p>© 2026 BMI Calculator | Stay Healthy, Stay Strong</p>
      </footer>

    </div>
  );
}

export default App;

```

## OUTPUT

<img width="1281" height="836" alt="image" src="https://github.com/user-attachments/assets/548398d8-47cc-4bdc-a48d-f39939798cb0" />
<img width="1320" height="886" alt="image" src="https://github.com/user-attachments/assets/dbc78e80-39f6-4c37-be1d-2d25e1dce462" />
<img width="1315" height="883" alt="image" src="https://github.com/user-attachments/assets/d49af417-0949-4150-a3d6-4867b58c4c94" />




## RESULT
The program for creating BMI Calculator using React Router is executed successfully.
