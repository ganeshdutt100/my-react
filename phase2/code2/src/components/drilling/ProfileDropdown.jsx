import React from "react";
import UserProfileCard from "./UserProfileCard";

const ProfileDropdown = ({ user }) => {
  return (
    <div>
      <div
        style={{
          padding: "15px",
          margin: "10px",
          border: "2px solid orange",
          backgroundColor: "#ddd",
        }}
      >
        <h3>Page 3: Profile Settings Dropdown</h3>
        {/* 🚨 Dropdown ko bhi data nahi chahiye, par wo card tak pahuncha raha hai */}
        <UserProfileCard user={user} />
      </div>
    </div>
  );
};

export default ProfileDropdown;
