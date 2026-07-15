import React, { useState } from "react";
import { UserContext } from "../UserContext";
import Navbar from "../components/contaxtApi/Navbar";

const ContextData = () => {
  const [user, setUser] = useState({
    name: "John Doe",
    city: "Delhi",
    isPremium: true,
  });

  return (
    <div>
      <UserContext.Provider value={user}>
        <div style={{ padding: "20px", border: "2px solid red" }}>
          <h1>Page 1: Main App Dashboard</h1>
          {/* Dekho, Navbar ko koi prop nahi diya! */}
          <Navbar />
        </div>
      </UserContext.Provider>
    </div>
  );
};

export default ContextData;
