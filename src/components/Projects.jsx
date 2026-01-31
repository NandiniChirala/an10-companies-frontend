import React, { useEffect, useState } from "react";
import axios from "axios";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/projects")
      .then(res => setProjects(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <section>
      <h2>Our Projects</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {projects.map((project) => (
          <div key={project._id} style={{ border: "1px solid #ccc", padding: "10px", width: "250px" }}>
            <img
              src={project.image}
              alt={project.name}
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <h3>{project.name}</h3>
            <p>{project.description.slice(0, 90)}...</p>
            <button>Read More</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
