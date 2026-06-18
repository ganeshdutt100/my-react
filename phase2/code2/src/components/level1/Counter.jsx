import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(50);
  const [likeCountCount, setLikeCountCount] = useState(0);
  const [isGymming, setIsGymming] = useState(false);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Add step</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <p>{count}</p>
      <button onClick={() => setIsGymming(!isGymming)}>
        {isGymming ? "Finish Session" : "Go to Gym"}
      </button>

      <p>{isGymming && "Status: Training... 🏋️"}</p>

      <button onClick={() => setLikeCountCount(likeCountCount + 1)}>
        Like Workout {likeCountCount} 💖
      </button>
      <p>
        Burned Calories , {Math.floor(count / 10)} ,
        {Math.floor(count / 10) >= 6 && (
          <div style={{ color: "gold", fontWeight: "bold" }}>
            Great job! You've reached a milestone! 🏆
          </div>
        )}
      </p>
    </div>
  );
};

export default Counter;
