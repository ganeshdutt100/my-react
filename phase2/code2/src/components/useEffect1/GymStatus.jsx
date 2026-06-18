import React, { useState, useEffect } from "react";

export const GymStatus = () => {
  const [status, setStatus] = useState("Loading...");
  const [count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setStatus("Gym is Open");
    }, 2000);
  }, [count]);
  return (
    <div>
      <h2>Status:{status}</h2>
      <p>Session Time : {count} mins</p>
      <button onClick={() => setCount(count + 1)}>Increase Time</button>
    </div>
  );
};
