import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Home.css"

function Home() {

  return (
    <div className="home-page">
      <Navbar />

      <section className="hero">
        {/* Left Content */}
        <div className="hero-content">
          <span className="hero-tag">
            BUILD YOUR FUTURE
          </span>

          <h1>
            Create Your
            <span> Professional Resume</span>
            {" "}In Minutes
          </h1>

          <p>
            Build a professional resume with beautiful templates.
            Customize, preview and download your resume easily.
          </p>

          <Link to="/register" className="hero-btn">
            Create My Resume →
          </Link>
        </div>

        {/* Right Resume Preview */}
        <div className="hero-image">
          <div className="resume-card">
            <h2>JOHN SMITH</h2>
            <p>Frontend Developer</p>
            <hr />

            <h4>EDUCATION</h4>
            <p>Bachelor of Computer Science</p>

            <h4>SKILLS</h4>
            <p>React • JavaScript • HTML • CSS</p>

            <h4>PROJECTS</h4>
            <p>Online Portfolio Website</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;