import React, { useState, useEffect } from "react";

function Timer() {
  // state mein total milliseconds save karenge
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive) {
      // Har 10ms mein state ko 10 se badhayenge
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive]); // Yahan dependency mein sirf isActive kaafi hai

  // Milliseconds ko Seconds aur Milliseconds format mein convert karne ke liye math logic:
  const formatTime = () => {
    const totalSeconds = Math.floor(time / 1000);
    const milliseconds = Math.floor((time % 1000) / 10); // 2 digits display ke liye

    // PadStart se single digit numbers ke aage '0' lag jayega (e.g., 5s -> 05s)
    const displaySeconds = String(totalSeconds).padStart(2, "0");
    const displayMs = String(milliseconds).padStart(2, "0");

    return `${displaySeconds}:${displayMs}`;
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "monospace",
      }}
    >
      {/* Format kiya hua time display hoga */}
      <h1>Time: {formatTime()}</h1>

      <button
        onClick={() => setIsActive(!isActive)}
        style={{ padding: "10px 20px", marginRight: "10px", fontSize: "16px" }}
      >
        {isActive ? "Pause" : "Start"}
      </button>

      <button
        onClick={() => {
          setTime(0);
          setIsActive(false);
        }}
        style={{ padding: "10px 20px", fontSize: "16px" }}
      >
        Reset
      </button>
    </div>
  );
}

export default Timer;
