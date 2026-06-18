import React from "react";
import ProjectCard from "../components/practices/ProjectCard";

const Practices2 = () => {
  const projectData = [
    {
      id: 1,
      title: "MERN Fitness App",
      techStack: ["React", "Node", "MongoDB", "Express"],
      status: "Completed",
      isPublic: true,
      stats: { stars: 120, forks: 45 },
    },
    {
      id: 2,
      title: "AI Chatbot",
      techStack: ["Python", "Gemini API", "React"],
      status: "In Progress",
      isPublic: false,
      stats: { stars: 0, forks: 0 },
    },
    {
      id: 3,
      title: "Crypto Dashboard",
      techStack: ["React 19", "Tailwind", "Web3"],
      status: "Completed",
      isPublic: true,
      stats: { stars: 250, forks: 80 },
    },
  ];
  const filteredProjects = projectData.filter(
    (project) =>
      project.status.toLowerCase() === "completed" && project.isPublic === true,
  );
  return (
    <div>
      {filteredProjects.map((item) => (
        <ProjectCard key={item.id} {...item} />
      ))}
    </div>
  );
};

export default Practices2;
