import React from "react";
import UserProfileCard from "./UserProfileCard"; // Page 4

export default function ProfileDropdown() {
  return (
    <div
      style={{
        padding: "15px",
        margin: "10px",
        border: "2px solid orange",
        backgroundColor: "#ddd",
      }}
    >
      <h3>Page 3: Profile Settings Dropdown</h3>
      <UserProfileCard /> {/* Koi prop nahi */}
    </div>
  );
}
