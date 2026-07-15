import React from "react";

const DiffStateRef = () => {
  const [text, setText] = useState("");
  // Humne click count rakhne ke liye state bana di
  const [clickCount, setClickCount] = useState(0);

  console.log("Component Render Hua! 🔄"); // Isse pata chalega page kab-kab refresh hua

  const handleSubmit = (e) => {
    e.preventDefault();
    // State update kar rahe hain
    setClickCount(clickCount + 1);
    console.log("Submit clicked: " + (clickCount + 1) + " times");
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
};

export default DiffStateRef;
