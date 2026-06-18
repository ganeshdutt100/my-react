import React from "react";

const EItem = ({ type, name, duration, isHighIntensity }) => {
  return (
    <div
      style={{
        padding: "10px",
        borderBottom: "1px solid #444",
        color: isHighIntensity ? "red" : "green",
      }}
    >
      {type} {name} {duration} {isHighIntensity}
      <button
        onClick={() => {
          alert(` Duration :  ${duration}`);
        }}
      >
        Details
      </button>
    </div>
  );
};

export default EItem;
