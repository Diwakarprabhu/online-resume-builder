import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../styles/MyResumes.css";

function MyResumes() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch resumes from MongoDB
  const fetchResumes = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "https://online-resume-builder-backend.onrender.com/api/resumes",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch resumes");
      }

      setResumes(data.resumes || []);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resume?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `https://online-resume-builder-backend.onrender.com/api/resumes/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete resume");
      }

      setResumes((prev) =>
        prev.filter((resume) => resume._id !== id)
      );

      alert("Resume deleted successfully!");

    } catch (err) {
      alert(err.message);
    }
  };
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="my-resumes-content">

        <div className="my-resumes-header">
          <div>
            <h1>My Resumes</h1>
            <p>Manage and organize all your resumes in one place.</p>
          </div>

          <Link to="/create-resume" className="my-resume-create-btn">
            + Create New Resume
          </Link>
        </div>

        <div className="resume-summary">
          <div className="resume-summary-card">
            <span>📄</span>
            <div>
              <h3>{resumes.length}</h3>
              <p>Total Resumes</p>
            </div>
          </div>
        </div>

        <section className="my-resume-list">

          <div className="my-resume-list-header">
            <h2>All Resumes</h2>
            <span>{resumes.length} Resumes</span>
          </div>

          {loading ? (
            <p>Loading resumes...</p>
          ) : error ? (
            <p className="error-message">{error}</p>
          ) : resumes.length === 0 ? (
            <div className="empty-resumes">
              <h3>No resumes yet!</h3>
              <p>Create your first professional resume.</p>
              <Link to="/create-resume" className="my-resume-create-btn">
                Create Resume
              </Link>
            </div>
          ) : (

            <div className="my-resume-grid">

              {resumes.map((resume) => (

                <div className="my-resume-card" key={resume._id}>

                  <div className="my-resume-card-top">
                    <div className="resume-file-icon">📄</div>
                    <span className="resume-status">Created</span>
                  </div>

                  <div className="my-resume-card-body">
                    <h3>{resume.title}</h3>

                    <p>
                      {resume.personal?.jobTitle || "No job title"}
                    </p>

                    <span>
                      Last updated:{" "}
                      {new Date(resume.updatedAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="my-resume-actions">

                    <Link
                      to={`/view-resume/${resume._id}`}
                      className="view-resume-btn"
                    >
                      View
                    </Link>

                    <Link
                      to={`/edit-resume/${resume._id}`}
                      className="edit-resume-btn"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      className="delete-resume-btn"
                      onClick={() => handleDelete(resume._id)}
                    >
                      Delete
                    </button>
                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </main>
    </div>
  );
}

export default MyResumes;