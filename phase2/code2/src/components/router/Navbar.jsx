import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.navBar}>
      {/* Website Logo ya Name */}
      <div style={styles.logo}>
        <Link to="/" style={styles.logoLink}>
          MyWebsite 🚀
        </Link>
      </div>

      {/* Navigation Links */}
      <ul style={styles.navLinks}>
        <li>
          <Link to="/" style={styles.link}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" style={styles.link}>
            About
          </Link>
        </li>
        <li>
          <Link to="/contact" style={styles.link}>
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}

// Simple Inline CSS Styles
const styles = {
  navBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#1a1a1a",
    padding: "15px 30px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
    fontFamily: "Arial, sans-serif",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
  },
  logoLink: {
    color: "#fff",
    textDecoration: "none",
  },
  navLinks: {
    listStyle: "none",
    display: "flex",
    gap: "20px",
    margin: 0,
    padding: 0,
  },
  link: {
    color: "#ccc",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
    transition: "color 0.3s ease",
  },
};

export default Navbar;
