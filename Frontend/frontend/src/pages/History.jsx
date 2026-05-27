import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function History() {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Session expired. Please login again.");
      setLoading(false);
      return;
    }

    const fetchHistory = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/scan/history",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setScans(res.data.scans || []);
      } catch (err) {
        console.error("History fetch error:", err.response);

        if (err.response?.status === 401) {
          setError("Unauthorized. Please login again.");
          localStorage.removeItem("token");
          setTimeout(() => navigate("/login"), 1500);
        } else {
          setError("Failed to load scan history");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [navigate]);

  /* =========================
     UI STATES
  ========================= */

  if (loading) {
    return (
      <div style={styles.center}>
        <p>Loading scan history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.center}>
        <p style={{ color: "red" }}>{error}</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Scan History</h2>
      <p style={styles.subtitle}>
        Previously analyzed brain MRI scans
      </p>

      {scans.length === 0 ? (
        <p style={styles.center}>No scan history found.</p>
      ) : (
        <div style={styles.list}>
          {scans.map((scan) => (
            <div key={scan._id} style={styles.card}>
              <div>
                <h4 style={styles.tumor}>
                  Tumor Type: {scan.tumorType}
                </h4>
                <p style={styles.date}>
                  {new Date(scan.createdAt).toLocaleString()}
                </p>

                {/* IMAGES */}
                <div style={styles.images}>
                  {/* Prediction */}
                  {scan.segmentationPath && (
                    <div>
                      <p style={styles.imageTitle}>Prediction</p>
                      <img
                        src={scan.segmentationPath}
                        alt="Prediction"
                        style={styles.image}
                      />
                    </div>
                  )}

                  {/* Overlay */}
                  {scan.previewPath && (
                    <div>
                      <p style={styles.imageTitle}>Overlay</p>
                      <img
                        src={scan.previewPath}
                        alt="Overlay"
                        style={styles.image}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================
   STYLES
========================= */

const styles = {
  page: {
    minHeight: "100vh",
    paddingTop: "80px",
    background: "transparent",
    textAlign: "center",
  },
  title: {
    fontSize: "26px",
    color: "#1e3a8a",
  },
  subtitle: {
    color: "#475569",
    marginBottom: "25px",
  },
  list: {
    maxWidth: "900px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
    textAlign: "left",
  },
  tumor: {
    color: "#2563eb",
    marginBottom: "6px",
  },
  date: {
    fontSize: "13px",
    color: "#64748b",
    marginBottom: "10px",
  },
  images: {
    display: "flex",
    gap: "30px",
    marginTop: "10px",
    flexWrap: "wrap",
  },
  imageTitle: {
    fontSize: "14px",
    fontWeight: "500",
    marginBottom: "6px",
  },
  image: {
    width: "200px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
  },
  center: {
    marginTop: "120px",
    textAlign: "center",
    color: "#475569",
  },
};

export default History;
