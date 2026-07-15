import React, { useState, useRef, useEffect } from "react";

// Test ke liye ek simple paragraph
const SAMPLE_TEXT =
  "React hooks make it easy to manage state and side effects in functional components.";

export function SpeedTypingTest() {
  // --- 1. STATE MANAGEMENT (Jo screen par dikhana hai) ---
  const [userInput, setUserInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(15); // 15 seconds ka test
  const [isTestActive, setIsTestActive] = useState(false);
  const [wpm, setWpm] = useState(0);

  // --- 2. REF MANAGEMENT (Jo background mein yaad rakhna hai) ---
  const inputRef = useRef(null); // Input DOM element ko pakadne ke liye (Auto-focus)
  const timerRef = useRef(null); // setInterval ki ID ko chupchap save rakhne ke liye

  // Function 1: Test Shuru Karne Ke Liye
  const startTest = () => {
    setUserInput("");
    setTimeLeft(15);
    setWpm(0);
    setIsTestActive(true);

    // Auto-Focus: Jaise hi start dabaye, cursor input box mein chala jaye
    setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 100);

    // Timer Chalu Kiya: Har 1 second mein time kam hoga
    // Humne iski ID ko state mein nahi, balki timerRef.current mein save kiya hai!
    timerRef.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          endTest(); // Agar time khatam toh test band
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
  };

  // Function 2: Test Khatam Karne Ke Liye
  const endTest = () => {
    setIsTestActive(false);
    // Timer ko stop karne ke liye humne ref se uski ID nikali
    clearInterval(timerRef.current);
  };

  // Function 3: Jab user type karega (Live WPM Calculation)
  const handleInputChange = (e) => {
    const value = e.target.value;
    setUserInput(value);

    // WPM Formula: (Sahi words / Beeta hua time)
    const wordsTyped = value.trim().split(" ").length;
    const timeSpent = (15 - timeLeft) / 60; // Minutes mein badla

    if (timeSpent > 0 && value.length > 0) {
      setWpm(Math.round(wordsTyped / timeSpent));
    }
  };

  // Clean-up: Agar user page chhod kar chala jaye toh timer band ho jaye
  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <div style={styles.container}>
      <h2>⌨️ Speed Typing Test</h2>

      {/* Target Paragraph */}
      <p style={styles.paragraph}>{SAMPLE_TEXT}</p>

      {/* Stats Display (State ki wajah se live change honge) */}
      <div style={styles.statsContainer}>
        <div style={styles.statBox}>
          Time Left: <strong>{timeLeft}s</strong>
        </div>
        <div style={styles.statBox}>
          Live WPM: <strong>{wpm}</strong>
        </div>
      </div>

      {/* Typing Input Area */}
      <textarea
        ref={inputRef} // InputRef ko connect kiya auto-focus ke liye
        value={userInput}
        onChange={handleInputChange}
        disabled={!isTestActive} // Jab tak start na dabe, type nahi kar sakte
        placeholder={
          isTestActive
            ? "Type karna shuru karo..."
            : "Pehle 'Start Test' button dabao..."
        }
        style={styles.textarea}
      />

      <br />

      {/* Control Button */}
      <button
        onClick={isTestActive ? endTest : startTest}
        style={isTestActive ? styles.btnStop : styles.btnStart}
      >
        {isTestActive ? "Stop Test 🛑" : "Start Test 🚀"}
      </button>
    </div>
  );
}

// Sundar dikhne ke liye simple inline CSS
const styles = {
  container: {
    maxWidth: "600px",
    margin: "30px auto",
    padding: "20px",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f4f6f9",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },
  paragraph: {
    fontSize: "18px",
    lineHeight: "1.6",
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "8px",
    borderLeft: "5px solid #007BFF",
    textAlign: "left",
    color: "#333",
  },
  statsContainer: {
    display: "flex",
    justifyContent: "space-around",
    margin: "20px 0",
  },
  statBox: {
    fontSize: "16px",
    backgroundColor: "#fff",
    padding: "10px 20px",
    borderRadius: "20px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },
  textarea: {
    width: "100%",
    height: "100px",
    padding: "12px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "2px solid #ccc",
    resize: "none",
    boxSizing: "border-box",
  },
  btnStart: {
    padding: "12px 25px",
    fontSize: "16px",
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    marginTop: "15px",
    fontWeight: "bold",
  },
  btnStop: {
    padding: "12px 25px",
    fontSize: "16px",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    marginTop: "15px",
    fontWeight: "bold",
  },
};
