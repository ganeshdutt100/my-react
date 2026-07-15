import React, { useRef, useState } from "react";

export const UseRef = () => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  const inputHandler = () => {
    console.log(ref.current);
    ref.current.focus();
    ref.current.placeholder = "Hello World";
    ref.current.value = "Hello World";
    ref.current.style.backgroundColor = "yellow";
    ref.current.style.color = "black";
  };
  const hideFun = () => {
    if (ref.current.style.display !== "none") {
      ref.current.style.display = "none";
    } else {
      ref.current.style.display = "inline";
    }
  };
  return (
    <div>
      <button onClick={hideFun}>hide</button>

      <input type="text" ref={ref} />
      <button onClick={inputHandler}>Focus</button>
    </div>
  );
};
