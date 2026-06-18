import { useState } from "react";

import "./App.css";
import Cards from "./components/Cards";
import Header from "./components/Header";
import ExerciseList from "./components/ExerciseList";
import ExerciseItem from "./components/ExerciseItem";
import Workouts from "./pages/Workouts";
import Practices from "./pages/Practices";
import ProjectCard from "./components/practices/ProjectCard";

function App() {
  const exercises = [
    { id: 1, name: "Chest", calories: 100, completed: true },
    { id: 2, name: "Biceps", calories: 50, completed: true },
    { id: 3, name: "Legs", calories: 300, completed: true },
    { id: 4, name: "Back", calories: 200, completed: false },
  ];
  return (
    <>
      <ProjectCard />
      {/* <Practices /> */}
      {/* <Workouts /> */}
      {/* <Header /> */}

      {/* <div>
        {exercises.map((item) => (
          <ExerciseItem
            key={item.id}
            exerciseName={item.name}
            calories={item.calories}
            isCompleted={item.completed}
          />
        ))}
      </div> */}
      {/* <ExerciseList /> */}
      {/*<ExerciseList />
      <ExerciseItem exerciseName="Chest" calories="100" isCompleted={true} />
      <ExerciseItem exerciseName="Biceps" calories="50" isCompleted={false} />
      <ExerciseItem exerciseName="Legs" calories="300" isCompleted={true} /> */}
    </>
  );
}

export default App;
