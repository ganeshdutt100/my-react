import React, { useState, useRef } from "react";

export function FormComponentWithRef() {
  const [text, setText] = useState("");
  // state ki jagah ref use kiya aur initial value 0 di
  const clickCountRef = useRef(0);

  console.log("Component Render Hua! 🔄"); // Yeh sirf input change par chalega, submit par nahi!

  const handleSubmit = (e) => {
    e.preventDefault();
    // Bina re-render kiye value background mein badh gayi!
    clickCountRef.current = clickCountRef.current + 1;
    console.log("Submit clicked: " + clickCountRef.current + " times");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Apna feedback likho..."
        />
        <button type="submit">Submit Feedback</button>
      </form>
    </div>
  );
}
