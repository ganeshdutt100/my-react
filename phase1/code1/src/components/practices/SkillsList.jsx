import React from "react";

const skillsList = ({ name, level, isLatelyLearned }) => {
  return (
    <div
      style={{
        color: level >= 90 ? "yellow" : "white",
      }}
    >
      <h3>{name}</h3>
      <p>Level: {level}</p>
      <p>Is Lately Learned: {isLatelyLearned && "new"}</p>
    </div>
  );
};

export default skillsList;
