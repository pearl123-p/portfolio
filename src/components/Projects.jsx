import "./Projects.css";

function Projects() {
  return (
    <section className="projects">
      <h2>My Projects</h2>

      <div className="project-container">

        <div className="project-card">
          <h3>E-Commerce Website</h3>
          <p>
            A simple shopping website built using React with product listing,
            cart and checkout.
          </p>
          <button>View Project</button>
        </div>

        <div className="project-card">
          <h3>Profile Page</h3>
          <p>
            A React profile page with Login and Signup functionality.
          </p>
          <button>View Project</button>
        </div>

      </div>
    </section>
  );
}

export default Projects;