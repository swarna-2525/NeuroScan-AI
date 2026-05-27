import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));
  const path = location.pathname;

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>NeuroScan AI</h2>

      <div>
        {/* HOME PAGE */}
        {path === "/" && (
          <>
            <Link to="/" style={styles.link}>Home</Link>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/signup" style={styles.link}>Signup</Link>
          </>
        )}

        {/* LOGIN PAGE */}
        {path === "/login" && (
          <>
            <Link to="/" style={styles.link}>Home</Link>
            <Link to="/signup" style={styles.link}>Signup</Link>
          </>
        )}

        {/* SIGNUP PAGE */}
        {path === "/signup" && (
          <>
            <Link to="/" style={styles.link}>Home</Link>
            <Link to="/login" style={styles.link}>Login</Link>
          </>
        )}

        {/* UPLOAD PAGE */}
        {path === "/upload" && (
          <>
            <Link to="/" style={styles.link}>Home</Link>
            {user && (
              <span style={styles.welcome}>
                Welcome, {user.fullName}
              </span>
            )}
          </>
        )}

        {/* HISTORY PAGE */}
        {path === "/history" && (
          <>
            <Link to="/" style={styles.link}>Home</Link>
            <Link to="/upload" style={styles.link}>Upload</Link>
          </>
        )}

        {/* RESULTS PAGE */}
        {path === "/results" && (
          <>
            <Link to="/" style={styles.link}>Home</Link>
            <Link to="/upload" style={styles.link}>Upload</Link>
            <Link to="/history" style={styles.link}>History</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: "fixed",   // keeps navbar at top
    top: 0,
    left: 0,
    width: "100%",
    zIndex: 1000,

    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#2563eb",
    color: "white",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "600",
  },
  link: {
    marginLeft: "20px",
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
  },
  welcome: {
    marginLeft: "20px",
    fontWeight: "500",
  },
};

export default Navbar;