import React, { useState } from "react";
import Navbar from "../components/drilling/Navbar";

const PropsDrilling = () => {
  const [user, setUser] = useState({
    name: "John Doe",
    isPremium: true,
  });

  return (
    <div>
      <Navbar user={user} />
    </div>
  );
};

export default PropsDrilling;
