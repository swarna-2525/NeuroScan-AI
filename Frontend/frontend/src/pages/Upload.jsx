import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Upload() {
  const [flair, setFlair] = useState(null);
  const [t1ce, setT1ce] = useState(null);
  const [t2, setT2] = useState(null);
  const [age, setAge] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleAnalyze = async () => {
    if (!flair || !t1ce || !t2) {
      setError("Please upload FLAIR, T1CE, and T2 MRI files.");
      return;
    }

    if (!age || Number(age) <= 0) {
      setError("Please enter a valid age greater than 0.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("flair", flair);
    formData.append("t1ce", t1ce);
    formData.append("t2", t2);
    formData.append("age", age);   // ✅ sending age

    try {
      const res = await axios.post(
        "http://localhost:5000/api/scan/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      navigate("/results", {
        state: { result: res.data.result },
      });
    } catch (err) {
      setError("Failed to analyze MRI scans. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <h3 style={styles.greeting}>
        Hello, {user?.fullName}
      </h3>

      <button style={styles.historyBtn} onClick={() => navigate("/history")}>
        View Scan History
      </button>

      <div style={styles.card}>
        <label>FLAIR MRI</label>
        <input type="file" onChange={(e) => setFlair(e.target.files[0])} />

        <label>T1CE MRI</label>
        <input type="file" onChange={(e) => setT1ce(e.target.files[0])} />

        <label>T2 MRI</label>
        <input type="file" onChange={(e) => setT2(e.target.files[0])} />

        <label>Patient Age</label>
        <input
          type="number"
          min="1"
          placeholder="Enter patient age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button
          style={styles.button}
          onClick={handleAnalyze}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>

        {error && <p style={styles.error}>{error}</p>}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    paddingTop: "80px",
    textAlign: "center",
    background: "transparent",
  },
  greeting: {
    color: "#1e3a8a",
    marginBottom: "10px",
  },
  historyBtn: {
    marginBottom: "20px",
    padding: "8px 16px",
    background: "#1e40af",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  card: {
    width: "420px",
    margin: "0 auto",
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  button: {
    marginTop: "15px",
    padding: "12px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  error: {
    color: "red",
    fontSize: "14px",
  },
};

export default Upload;
