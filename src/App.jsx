import { useState } from "react";
import "./App.css";

function App() {
  const [pincode, setPincode] = useState("");
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLookup = async () => {
    setError("");
    setData([]);

    if (pincode.length !== 6) {
      setError("Pincode must be 6 digits!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`
      );
      const result = await response.json();

      if (result[0].Status !== "Success") {
        setError(result[0].Message);
        setLoading(false);
        return;
      }

      setData(result[0].PostOffice);
      setLoading(false);
    } catch (err) {
      setError("Something went wrong while fetching data.");
      setLoading(false);
    }
  };

  const filteredData = data.filter((office) =>
    office.Name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Pincode Lookup</h1>

      <div className="search-box">
        <input
          type="number"
          placeholder="Enter 6-digit pincode"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
        />
        <button onClick={handleLookup}>Lookup</button>
      </div>

      {loading && <div className="loader"></div>}

      {error && <p className="error">{error}</p>}

      {data.length > 0 && (
        <input
          type="text"
          className="filter"
          placeholder="Filter by Post Office Name"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      )}

      <div className="results">
        {filteredData.length > 0 ? (
          filteredData.map((office, index) => (
            <div className="card" key={index}>
              <h3>{office.Name}</h3>
              <p>
                <strong>Pincode:</strong> {office.Pincode}
              </p>
              <p>
                <strong>District:</strong> {office.District}
              </p>
              <p>
                <strong>State:</strong> {office.State}
              </p>
            </div>
          ))
        ) : (
          data.length > 0 &&
          filteredData.length === 0 && (
            <p className="error">
              Couldn't find the postal data you're looking for…
            </p>
          )
        )}
      </div>
    </div>
  );
}

export default App;
