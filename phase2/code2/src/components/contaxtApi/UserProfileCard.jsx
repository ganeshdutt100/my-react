import React, { useContext } from "react";
import { UserContext } from "/src/UserContext"; // Context import kiya

export default function UserProfileCard() {
  // useContext ko bataya ki mujhe 'UserContext' wala data chahiye
  const user = useContext(UserContext);

  return (
    <div
      style={{
        padding: "15px",
        margin: "10px",
        border: "2px solid green",
        backgroundColor: "#fffdf0",
      }}
    >
      <h4>Page 4: User Profile Card</h4>

      {/* Direct data use kar rahe hain */}
      <p>
        <strong>User Name:</strong> {user.name}
      </p>
      <p>
        <strong>Location:</strong> {user.city}
      </p>
      <p>
        <strong>Status:</strong> {user.isPremium ? "👑 Premium" : "Standard"}
      </p>
    </div>
  );
}
