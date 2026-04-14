import { useState } from "react";
import MapView from "./Map";

function App() {
  const [budget, setBudget] = useState(50000);
  const [city, setCity] = useState("All");
  const [recommendation, setRecommendation] = useState(null);

  // Fetch recommendation
  const getRecommendation = () => {
    fetch(`http://127.0.0.1:8000/recommend?budget=${budget}`)
      .then((res) => res.json())
      .then((data) => setRecommendation(data))
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>UrbanMove AI</h1>

      {/* Budget Filter */}
      <div style={{ textAlign: "center", margin: "10px" }}>
        <label>Max Budget: ₹{budget}</label>
        <br />
        <input
          type="range"
          min="10000"
          max="100000"
          step="1000"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />
      </div>

      {/* City Filter */}
      <div style={{ textAlign: "center", margin: "10px" }}>
        <label>Select City:</label>
        <br />
        <select value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="All">All</option>
          <option value="Delhi">Delhi</option>
          <option value="Noida">Noida</option>
          <option value="Gurgaon">Gurgaon</option>
        </select>
      </div>

      {/* Recommendation Button */}
      <div style={{ textAlign: "center", margin: "10px" }}>
        <button onClick={getRecommendation}>
          Get Best Recommendation
        </button>
      </div>

      {/* Recommendation Display */}
      {recommendation && !recommendation.message && (
        <div style={{ textAlign: "center", margin: "10px" }}>
          <h3>Recommended House</h3>
          <p><strong>{recommendation.location}</strong></p>
          <p>{recommendation.price}</p>
          <p>{recommendation.city}</p>
        </div>
      )}

      {/* Map */}
      <MapView budget={budget} city={city} />
    </div>
  );
}

export default App;