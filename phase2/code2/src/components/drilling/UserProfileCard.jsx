import React from "react";

const UserProfileCard = ({ user }) => {
  return (
    <div>
      <div
        style={{
          padding: "15px",
          margin: "10px",
          border: "2px solid green",
          backgroundColor: "#fffdf0",
        }}
      >
        <h4>Page 4: User Profile Card</h4>
        {/* 🎉 Asli use yahan ho raha hai */}
        <p>
          <strong>User Name:</strong> {user.name}
        </p>
        <p>
          <strong>Account Status:</strong>{" "}
          {user.isPremium ? "👑 Premium User" : "Standard"}
        </p>
      </div>
    </div>
  );
};

export default UserProfileCard;
