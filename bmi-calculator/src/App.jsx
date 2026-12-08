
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
