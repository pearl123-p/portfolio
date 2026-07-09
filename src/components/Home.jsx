import "./Home.css";

function Home() {
  return (
    <section className="home">
      <div className="home-text">
        <h1>Hello, I'm Pearl</h1>

        <h2>IT Engineering Student</h2>

        <p>
          I am an IT Engineering student passionate about web
          development, React, JavaScript and learning new technologies.
        </p>

        <button>Download Resume</button>
      </div>

      <div className="home-image">
        <div className="photo-placeholder">
          Your Photo
        </div>
      </div>
    </section>
  );
}

export default Home;