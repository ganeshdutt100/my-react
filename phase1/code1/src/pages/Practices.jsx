import React from "react";
import SkillsList from "../components/practices/skillsList";

const Practices = () => {
  const skillsData = [
    {
      id: 1,
      name: "React 19",
      category: "Frontend",
      level: 90,
      isLatelyLearned: true,
    },
    {
      id: 2,
      name: "Node.js",
      category: "Backend",
      level: 85,
      isLatelyLearned: false,
    },
    {
      id: 3,
      name: "Tailwind CSS",
      category: "Frontend",
      level: 95,
      isLatelyLearned: true,
    },
    {
      id: 4,
      name: "MongoDB",
      category: "Backend",
      level: 80,
      isLatelyLearned: false,
    },
    {
      id: 5,
      name: "Python",
      category: "Data Science",
      level: 70,
      isLatelyLearned: true,
    },
  ];
  return (
    <div>
      {skillsData
        .filter(
          (item) =>
            item.category === "Frontend" || item.category === "Data Science",
        )
        .map((item) => (
          <SkillsList key={item.id} {...item} />
        ))}
    </div>
  );
};

export default Practices;
