import { useState, useEffect } from "react";
import fallbackCountries from "./data/countries.json";

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dataSource, setDataSource] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/countries")
      .then((res) => {
        if (!res.ok) {
          throw new Error("API request failed");
        }
        const contentType = res.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
          throw new Error("Response is not JSON");
        }
        return res.json();
      })
      .then((data) => {
        if (data && Array.isArray(data.data)) {
          setCountries(data.data);
          setDataSource("api");
          setLoading(false);
        } else {
          throw new Error("Invalid response format");
        }
      })
      .catch(() => {
        setCountries(fallbackCountries.data || []);
        setDataSource("fallback (local import)");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ padding: 20 }}>
        <h1>Loading countries...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 20 }}>
        <h1>Error: {error}</h1>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Total Countries : {countries.length}</h1>

      {countries.map((country) => (
        <div
          key={country.iso2}
          style={{
            border: "1px solid #ddd",
            padding: 15,
            marginBottom: 10,
          }}
        >
          <h2>{country.country}</h2>

          <p>ISO2 : {country.iso2}</p>

          <p>ISO3 : {country.iso3}</p>

          <p>Total Cities : {country.cities.length}</p>
        </div>
      ))}
    </div>
  );
}

export default App;