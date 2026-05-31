import { useState } from "react";

const FUEL_TYPES = ["Petrol", "Diesel", "CNG", "LPG"];
const USE_CASES = ["City commute", "Highway travel", "Family trips", "Daily office use"];

export default function App() {
  const [prefs, setPrefs] = useState({
    budget: 500000,
    fuel: "Petrol",
    use_case: "City commute",
    seats: 5,
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResults(null);
    try {
      const res = await fetch("https://cardekho-ai-production.up.railway.app/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(prefs),
      });
      const data = await res.json();
      setResults(data.recommendations);
    } catch (e) {
      setError("Something went wrong. Make sure the backend is running.");
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", fontFamily: "sans-serif", padding: "0 20px" }}>
      <h1 style={{ fontSize: 28, fontWeight: "bold", marginBottom: 4 }}>🚗 CarDekho AI Assistant</h1>
      <p style={{ color: "#666", marginBottom: 32 }}>Tell us what you need — we'll find your perfect car.</p>

      <div style={{ background: "#f9f9f9", borderRadius: 12, padding: 24, marginBottom: 24 }}>
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "block", fontWeight: 600, marginBottom: 8 }}>
            Budget: ₹{prefs.budget.toLocaleString("en-IN")}
          </label>
          <input
            type="range"
            min={100000}
            max={2000000}
            step={50000}
            value={prefs.budget}
            onChange={(e) => setPrefs({ ...prefs, budget: Number(e.target.value) })}
            style={{ width: "100%" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#999" }}>
            <span>₹1L</span><span>₹20L</span>
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "block", fontWeight: 600, marginBottom: 8 }}>Fuel Type</label>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {FUEL_TYPES.map((f) => (
              <button
                key={f}
                onClick={() => setPrefs({ ...prefs, fuel: f })}
                style={{
                  padding: "8px 18px",
                  borderRadius: 20,
                  border: "2px solid",
                  borderColor: prefs.fuel === f ? "#2563eb" : "#ddd",
                  background: prefs.fuel === f ? "#2563eb" : "white",
                  color: prefs.fuel === f ? "white" : "#333",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "block", fontWeight: 600, marginBottom: 8 }}>Use Case</label>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {USE_CASES.map((u) => (
              <button
                key={u}
                onClick={() => setPrefs({ ...prefs, use_case: u })}
                style={{
                  padding: "8px 18px",
                  borderRadius: 20,
                  border: "2px solid",
                  borderColor: prefs.use_case === u ? "#2563eb" : "#ddd",
                  background: prefs.use_case === u ? "#2563eb" : "white",
                  color: prefs.use_case === u ? "white" : "#333",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: "block", fontWeight: 600, marginBottom: 8 }}>Seats Needed</label>
          <div style={{ display: "flex", gap: 10 }}>
            {[4, 5, 7].map((s) => (
              <button
                key={s}
                onClick={() => setPrefs({ ...prefs, seats: s })}
                style={{
                  padding: "8px 18px",
                  borderRadius: 20,
                  border: "2px solid",
                  borderColor: prefs.seats === s ? "#2563eb" : "#ddd",
                  background: prefs.seats === s ? "#2563eb" : "white",
                  color: prefs.seats === s ? "white" : "#333",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                {s} seats
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            background: loading ? "#93c5fd" : "#2563eb",
            color: "white",
            border: "none",
            borderRadius: 8,
            fontSize: 16,
            fontWeight: 600,
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Finding your perfect car..." : "Find My Car →"}
        </button>
      </div>

      {error && (
        <div style={{ background: "#fee2e2", color: "#dc2626", padding: 16, borderRadius: 8, marginBottom: 16 }}>
          {error}
        </div>
      )}

      {results && results.length === 0 && (
        <div style={{ background: "#fef9c3", color: "#854d0e", padding: 16, borderRadius: 8 }}>
          No cars found for your criteria. Try adjusting your budget or fuel type.
        </div>
      )}

      {results && results.length > 0 && (
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Your Shortlist</h2>
          {results.map((car, i) => (
            <div key={i} style={{ background: "white", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20, marginBottom: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <h3 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{car.name}</h3>
                <span style={{ fontSize: 18, fontWeight: 700, color: "#2563eb" }}>₹{Number(car.price).toLocaleString("en-IN")}</span>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
                {[car.year, car.fuel, car.transmission, car.mileage, `${car.seats} seats`].map((tag, j) => (
                  <span key={j} style={{ background: "#f3f4f6", padding: "3px 10px", borderRadius: 20, fontSize: 13, color: "#555" }}>{tag}</span>
                ))}
              </div>
              <p style={{ margin: 0, color: "#444", fontSize: 14, lineHeight: 1.6 }}>💡 {car.why}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}