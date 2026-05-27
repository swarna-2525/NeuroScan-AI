import { useNavigate } from "react-router-dom";

 
function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        

        <h1 style={styles.title}>NeuroScan AI</h1>

        <h3 style={styles.subtitle}>
          AI-powered Brain Tumor Segmentation & Classification System
        </h3>

        <p style={styles.description}>
          Upload multi-modal MRI scans to automatically classify brain tumors
          and precisely segment tumor regions using deep learning models for
          accurate clinical decision support.
        </p>

        {/* Feature Cards */}
        <div style={styles.cards}>
          <div style={styles.card}>
            <h4>🧠 Tumor Classification</h4>
            <p>
              Automatically classifies brain tumors (such as HGG and LGG) from
              MRI scans using CNN-based deep learning models.
            </p>
          </div>

          <div style={styles.card}>
            <h4>🎯 Tumor Segmentation</h4>
            <p>
              Precisely segments tumor regions from MRI images using advanced
              architectures like U-Net for accurate localization.
            </p>
          </div>

          <div style={styles.card}>
            <h4>🔐 Secure & Reliable</h4>
            <p>
              Ensures secure handling of medical data and provides fast,
              consistent AI-assisted results.
            </p>
          </div>
        </div>

        {/* Get Started Button */}
        <button
          style={styles.button}
          onClick={() => navigate("/login")}
        >
          Get Started
        </button>

        {/* Auth Links */}
        <p style={styles.authLinks}>
          <span
            style={styles.link}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
          {" | "}
          <span
            style={styles.link}
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
 page: {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  background: "transparent",
},
  hero: {
    maxWidth: "900px",
    textAlign: "center",
    marginTop: "80px",
    padding: "20px",
  },
  icon: {
    fontSize: "48px",
    marginBottom: "10px",
  },
  title: {
    fontSize: "42px",
    marginBottom: "10px",
    color: "#1e3a8a",
  },
  subtitle: {
    fontSize: "18px",
    fontWeight: "500",
    color: "#2563eb",
    marginBottom: "20px",
  },
  description: {
    fontSize: "16px",
    color: "#374151",
    maxWidth: "700px",
    margin: "0 auto 40px",
    lineHeight: "1.6",
  },
  cards: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: "40px",
  },
  card: {
    background: "white",
    borderRadius: "10px",
    padding: "20px",
    width: "260px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    textAlign: "left",
  },
  button: {
    padding: "12px 30px",
    fontSize: "16px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  authLinks: {
    marginTop: "15px",
    color: "#2563eb",
  },
  link: {
    cursor: "pointer",
    fontWeight: "500",
  },
};

export default Home;
