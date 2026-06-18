import React from "react";
import EItem from "../components/EItem";

const Workouts = () => {
  const workoutData = [
    {
      id: 1,
      type: "Cardio",
      name: "Running",
      duration: 30,
      isHighIntensity: true,
    },
    {
      id: 2,
      type: "Strength",
      name: "Push-ups",
      duration: 15,
      isHighIntensity: false,
    },
    {
      id: 3,
      type: "Cardio",
      name: "Cycling",
      duration: 45,
      isHighIntensity: true,
    },
    {
      id: 4,
      type: "Strength",
      name: "Squats",
      duration: 20,
      isHighIntensity: false,
    },
  ];
  // const filteredData = workoutData.filter((item) => item.type === "Strength");

  return (
    <>
      {workoutData
        .filter((item) => item.type === "Cardio")
        .map((item) => (
          <EItem key={item.id} {...item} />
        ))}
      {/* {filteredData.map((item) => (
        <EItem key={item.id} {...item} />
      ))} */}
    </>
  );
};

export default Workouts;
