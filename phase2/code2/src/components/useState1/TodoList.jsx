import React, { useState } from "react";

const TodoList = () => {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);

  const userHandler = () => {
    if (input.trim() === "") return alert("please enter your value ");
    setList([...list, input]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      userHandler();
    }
  };

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={userHandler}>Add </button>
      <button onClick={() => setList([])}>Delete all Data </button>
      <div>
        {list.map((item) => (
          <div key={item}>
            {item}
            <button onClick={() => setList(list.filter((i) => i !== item))}>
              remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default TodoList;
