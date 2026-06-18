import React from "react";

const ProjectCard = ({ title, techStack, status, isPublic, stats }) => {
  const isReact19 = techStack?.includes("React 19") || false;
  return (
    <div
      style={{
        border: isReact19 ? "2px solid  cyan" : "1px solid #ccc",
      }}
    >
      <h2>{title}</h2>
      <p>Technologies: {techStack?.join(", ") || "Not Specified"}</p>
      <p>Status : {status}</p>
      <p>Visibility: {isPublic ? "Public" : "Private"}</p>
      <p>
        Stats: {stats?.stars || 0} Stars, {stats?.forks || 0} Forks
      </p>
    </div>
  );
};

export default ProjectCard;
