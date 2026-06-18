import React from "react";
import { useState, useEffect } from "react";

const Code1 = () => {
  const [quote, setQuote] = useState("Loading quote...");
  const [count, setCount] = useState(0);

  // Example 1: Run only once on Load (Empty Array)
  useEffect(() => {
    console.log("App load ho gayi! API call kar rahe hain...");

    // Fake API call simulation
    setTimeout(() => {
      setQuote("The only bad workout is the one that didn't happen.");
    }, 2000);
  }, []);

  // Example 2: Run when 'count' changes
  useEffect(() => {
    if (count > 0) {
      document.title = `Steps: ${count}`;
      console.log("Title update ho gaya!");
    }
  }, [count]);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Motivation:</h2>
      <p style={{ fontStyle: "italic", color: "gold" }}>"{quote}"</p>

      <hr />

      <h3>Step Tracker: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Add Step</button>
    </div>
  );
};

export default Code1;
