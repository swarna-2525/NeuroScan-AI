import { useLocation, useNavigate } from "react-router-dom";

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const result =
    location.state?.result?.result || location.state?.result;

  if (!result) {
    return (
      <div style={styles.center}>
        <h2>No results found</h2>
        <button style={styles.button} onClick={() => navigate("/")}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Analysis Results</h1>

        {/* Tumor Type */}
        <div style={styles.topCard}>
          <h3>Tumor Type</h3>
          <p
            style={{
              ...styles.highlight,
              color:
                result.tumorType === "HGG"
                  ? "#dc2626"
                  : "#16a34a",
            }}
          >
            {result.tumorType}
          </p>
        </div>

        {/* Survival + Volume */}
        <div style={styles.row}>
          <div style={styles.card}>
            <h3>Predicted Survival</h3>
            <p style={styles.highlight}>
              {result.survivalDays !== undefined
                ? `${result.survivalDays} days`
                : "Not Available"}
            </p>
            <p>{result.survivalCategory || "Unavailable"}</p>
          </div>

          <div style={styles.card}>
            <h3>Tumor Volume Analysis (cm³)</h3>
            <p>
              <strong>Total Tumor:</strong>{" "}
              {result.tumorVolume ?? "N/A"}
            </p>
            <p>
              <strong>Core Tumor:</strong>{" "}
              {result.coreVolume ?? "N/A"}
            </p>
            <p>
              <strong>Edema:</strong>{" "}
              {result.edemaVolume ?? "N/A"}
            </p>
            <p>
              <strong>Enhancing Tumor:</strong>{" "}
              {result.enhanceVolume ?? "N/A"}
            </p>
          </div>
        </div>

        {/* Images */}
        <div style={styles.imageGrid}>
          <div style={styles.imageCard}>
            <h3>Prediction</h3>

            <img
              src={result.predictionImage}
              alt="Prediction"
              style={styles.image}
            />

            {/* 🔵 COLOR LEGEND */}
            <div style={styles.legend}>
              <div style={styles.legendItem}>
                <span
                  style={{
                    ...styles.colorBox,
                    background: "#0000ff",
                  }}
                ></span>
                Core Tumor
              </div>

              <div style={styles.legendItem}>
                <span
                  style={{
                    ...styles.colorBox,
                    background: "#ffff00",
                  }}
                ></span>
                Edema
              </div>

              <div style={styles.legendItem}>
                <span
                  style={{
                    ...styles.colorBox,
                    background: "#00ff00",
                  }}
                ></span>
                Enhancing Tumor
              </div>
            </div>
          </div>

          <div style={styles.imageCard}>
            <h3>Overlay</h3>
            <img
              src={result.overlayImage}
              alt="Overlay"
              style={styles.image}
            />
          </div>
        </div>

        <button
          style={styles.button}
          onClick={() => navigate("/upload")}
        >
          Analyze Another Scan
        </button>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    paddingTop: "90px",
    background: "transparent",
    display: "flex",
    justifyContent: "center",
  },

  container: {
    width: "100%",
    maxWidth: "1100px",
    textAlign: "center",
  },

  title: {
    fontSize: "32px",
    color: "#1e3a8a",
    marginBottom: "30px",
  },

  topCard: {
    background: "rgba(255,255,255,0.95)",
    padding: "20px",
    width: "350px",
    margin: "0 auto 30px auto",
    borderRadius: "14px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },

  row: {
    display: "flex",
    justifyContent: "center",
    gap: "40px",
    flexWrap: "wrap",
    marginBottom: "40px",
  },

  card: {
    background: "rgba(255,255,255,0.95)",
    padding: "20px",
    width: "350px",
    borderRadius: "14px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },

  highlight: {
    fontSize: "20px",
    fontWeight: "700",
  },

  imageGrid: {
    display: "flex",
    justifyContent: "center",
    gap: "50px",
    flexWrap: "wrap",
    marginBottom: "40px",
  },

  imageCard: {
    background: "rgba(255,255,255,0.95)",
    padding: "15px",
    borderRadius: "14px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.1)",
  },

  image: {
    width: "360px",
    height: "360px",
    objectFit: "contain",
    borderRadius: "10px",
  },

  legend: {
    marginTop: "15px",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },

  legendItem: {
    display: "flex",
    alignItems: "center",
    fontSize: "14px",
    fontWeight: "500",
  },

  colorBox: {
    width: "14px",
    height: "14px",
    marginRight: "6px",
    borderRadius: "3px",
  },

  button: {
    padding: "12px 28px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer",
  },

  center: {
    marginTop: "120px",
    textAlign: "center",
  },
};

export default Results;