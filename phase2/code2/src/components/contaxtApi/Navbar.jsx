import React from "react";
import ProfileDropdown from "./ProfileDropdown"; // Page 3

export default function Navbar() {
  return (
    <nav
      style={{
        padding: "15px",
        margin: "10px",
        border: "2px solid blue",
        backgroundColor: "#eee",
      }}
    >
      <h2>Page 2: Header/Navbar</h2>
      <ProfileDropdown /> {/* Koi prop nahi */}
    </nav>
  );
}
