import React, { useState } from "react";

const Input = () => {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        onClick={() => (
          setList([...list, input]),
          setInput(""),
          input.trim() === "" && alert("enter your data")
        )}
      >
        Add Exercise
      </button>
      {list.map((item) => (
        <div key={item}>{item}</div>
      ))}
    </div>
  );
};

export default Input;
