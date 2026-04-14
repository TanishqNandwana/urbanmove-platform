import Map, { Marker, Popup } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { useState, useEffect } from "react";

export default function MapView({ budget, city }) {
  const [houses, setHouses] = useState([]);
  const [selectedHouse, setSelectedHouse] = useState(null);

  // Fetch data from backend
  useEffect(() => {
    fetch("http://127.0.0.1:8000/houses")
      .then((res) => res.json())
      .then((data) => setHouses(data))
      .catch((err) => console.error("API Error:", err));
  }, []);

  // Filter logic (budget + city)
  const filteredHouses = houses.filter((house) => {
    const price =
      parseInt(house.price.replace("₹", "").replace("K", "")) * 1000;

    const matchesBudget = price <= budget;
    const matchesCity = city === "All" || house.city === city;

    return matchesBudget && matchesCity;
  });

  return (
    <Map
      initialViewState={{
        longitude: 77.2090,
        latitude: 28.6139,
        zoom: 10,
      }}
      style={{ width: "100%", height: "90vh" }}
      mapStyle="mapbox://styles/mapbox/streets-v11"
      mapboxAccessToken={import.meta.env.VITE_MAPBOX_TOKEN}

    >
      {/* Markers */}
      {filteredHouses.map((house) => (
        <Marker
          key={house.id}
          latitude={house.latitude}
          longitude={house.longitude}
        >
          <div
            onClick={() => setSelectedHouse(house)}
            style={{
              background: "black",
              color: "white",
              padding: "6px 10px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "12px",
            }}
          >
            {house.price}
          </div>
        </Marker>
      ))}

      {/* Popup */}
      {selectedHouse && (
        <Popup
          latitude={selectedHouse.latitude}
          longitude={selectedHouse.longitude}
          onClose={() => setSelectedHouse(null)}
          closeOnClick={false}
        >
          <div>
            <h3>{selectedHouse.location}</h3>
            <p>Rent: {selectedHouse.price}</p>
            <p>City: {selectedHouse.city}</p>
          </div>
        </Popup>
      )}
    </Map>
  );
}