import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../styles/Dashboard.css";

function Dashboard() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://online-resume-builder-backend.onrender.com/api/resumes",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch resumes!");
        }

        setResumes(data.resumes);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResumes();
  }, []);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-content">
        <div className="dashboard-header">
          <div>
            <h1>Welcome to ResumeCraft! 👋</h1>
            <p>Manage your resumes and build your career.</p>
          </div>

          <Link to="/create-resume" className="create-btn">
            + Create New Resume
          </Link>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Total Resumes</h3>
            <h2>{loading ? "..." : resumes.length}</h2>
            <p>Your saved resumes</p>
          </div>

          <div className="dashboard-card">
            <h3>Templates Available</h3>
            <h2>10</h2>
            <p>Professional designs</p>
          </div>
        </div>

        <section className="recent-section">
          <h2>Recent Resumes</h2>

          {loading ? (
            <p>Loading resumes...</p>
          ) : error ? (
            <p className="error-message">{error}</p>
          ) : resumes.length === 0 ? (
            <div className="empty-resumes">
              <h3>No resumes yet!</h3>
              <p>Create your first professional resume.</p>

              <Link to="/create-resume" className="create-btn">
                Create Resume
              </Link>
            </div>
          ) : (
            <div>
              <div className="recent-resume-grid">
                {resumes.slice(0, 5).map((resume) => (
                  <div className="dashboard-card" key={resume._id}>
                    <h3>{resume.title}</h3>
                    <p>
                      {resume.personal?.fullName || user.name || "Unnamed"}
                    </p>
                    <p>
                      Last updated:{" "}
                      {new Date(resume.updatedAt).toLocaleDateString()}
                    </p>

                    <Link
                      to={`/view-resume/${resume._id}`}
                      className="dashboard-view-btn"
                    >
                      View Resume
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
            </section>
      </main>
    </div>
  );
}

export default Dashboard;