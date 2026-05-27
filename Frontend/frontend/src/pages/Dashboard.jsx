import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Welcome to NeuroScan AI</h2>
      <p style={styles.subtitle}>
        AI-powered Brain Tumor Segmentation & Classification
      </p>

      <div style={styles.cardContainer}>
        {/* Upload option */}
        <div
          style={styles.card}
          onClick={() => navigate("/upload")}
        >
          <h3 style={styles.cardTitle}>Upload New Scan</h3>
          <p style={styles.cardText}>
            Upload MRI scans for AI analysis
          </p>
        </div>

        {/* History option */}
        <div
          style={styles.card}
          onClick={() => navigate("/history")}
        >
          <h3 style={styles.cardTitle}>View History</h3>
          <p style={styles.cardText}>
            View your previous scan results
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "transparent",
    paddingTop: "100px",
    textAlign: "center",
  },
  title: {
    fontSize: "28px",
    color: "#1e3a8a",
  },
  subtitle: {
    color: "#475569",
    marginBottom: "40px",
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },
  card: {
    width: "260px",
    padding: "30px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.1)",
    cursor: "pointer",
  },
  cardTitle: {
    fontSize: "20px",
    color: "#2563eb",
    marginBottom: "10px",
  },
  cardText: {
    color: "#475569",
    fontSize: "14px",
  },
};

export default Dashboard;
