import React from "react";

const ExerciseItem = ({ exerciseName, calories, isCompleted }) => {
  return (
    <div
      style={{
        padding: "10px",
        borderBottom: "1px solid #444",
        color: isCompleted ? "gray" : "white", // Naya logic: Complete hone par color halka ho jaye
      }}
    >
      <h3>
        {exerciseName} {isCompleted ? "✅" : "⏳"}
        <span style={{ fontSize: "12px", marginLeft: "10px" }}>
          ({calories} kcal)
        </span>
      </h3>
    </div>
  );
};

export default ExerciseItem;
