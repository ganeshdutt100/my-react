import React from "react";
import ProfileDropdown from "./ProfileDropdown";

const Navbar = ({ user }) => {
  return (
    <div>
      <nav
        style={{
          padding: "15px",
          margin: "10px",
          border: "2px solid blue",
          backgroundColor: "#eee",
        }}
      >
        <h2>Page 2: Header/Navbar {user.name} </h2>
        {/* 🚨 Navbar ko is data se koi matlab nahi, par wo aage bhej raha hai */}
        <ProfileDropdown user={user} />
      </nav>
    </div>
  );
};

export default Navbar;
