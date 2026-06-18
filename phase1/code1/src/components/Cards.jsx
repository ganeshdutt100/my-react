import React from "react";

const Cards = ({ name, duration, difficulty }) => {
  return (
    <div class="card">
      <h2>{name}</h2>
      <p>Duration: {duration}</p>
      <p>Difficulty: {difficulty}</p>
      <button onClick={() => alert(`${name} shuru ho rha hai!`)}>
        Start Exercise
      </button>
    </div>
  );
};

export default Cards;
