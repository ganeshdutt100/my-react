import React from "react";

const Header = ({ title = "Default Workout Plan" }) => {
  return (
    <>
      <h2>{title}</h2>
    </>
  );
};

export default Header;
