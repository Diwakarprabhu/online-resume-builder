import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../styles/CreateResume.css";

function EditResume() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch existing resume
  useEffect(() => {
    const fetchResume = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `https://online-resume-builder-backend.onrender.com/api/resumes/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch resume");
        }

        setResume(data.resume);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id]);

  // Update form fields
  const handlePersonalChange = (e) => {
    const { name, value } = e.target;

    setResume((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [name]: value,
      },
    }));
  };

  const handleArrayChange = (section, index, e) => {
    const { name, value } = e.target;

    setResume((prev) => ({
      ...prev,
      [section]: prev[section].map((item, i) =>
        i === index ? { ...item, [name]: value } : item
      ),
    }));
  };

  const handleSkillChange = (type, value) => {
    setResume((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [type]: value.split(",").map((item) => item.trim()).filter(Boolean),
      },
    }));
  };

  // Save updated resume
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `https://online-resume-builder-backend.onrender.com/api/resumes/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: resume.title,
            personal: resume.personal,
            education: resume.education,
            experience: resume.experience,
            skills: resume.skills,
            projects: resume.projects,
            templateId: resume.templateId,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update resume");
      }

      alert("Resume updated successfully!");
      navigate("/my-resumes");

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <h2>Loading resume...</h2>;
  }

  if (error && !resume) {
    return <h2>{error}</h2>;
  }

  if (!resume) {
    return <h2>Resume not found!</h2>;
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="create-resume-content">

        <div className="create-resume-header">
          <h1>Edit Your Resume</h1>
          <p>Update your existing resume details.</p>
          <Link to="/my-resumes" className="back-resumes-btn">
            ← Back to My Resumes
          </Link>
        </div>

        <form onSubmit={handleUpdate} className="resume-form-card">

          <h2>Personal Information</h2>

          {[
            ["fullName", "Full Name"],
            ["jobTitle", "Job Title"],
            ["email", "Email"],
            ["phone", "Phone"],
            ["location", "Location"],
          ].map(([name, label]) => (
            <div className="form-group" key={name}>
              <label>{label}</label>
              <input
                name={name}
                value={resume.personal?.[name] || ""}
                onChange={handlePersonalChange}
              />
            </div>
          ))}

          <div className="form-group">
            <label>Professional Summary</label>
            <textarea
              name="summary"
              value={resume.personal?.summary || ""}
              onChange={handlePersonalChange}
            />
          </div>

          <hr />

          <h2>Education</h2>

          {resume.education?.map((item, index) => (
            <div key={index}>
              {[
                ["college", "College"],
                ["degree", "Degree"],
                ["department", "Department"],
                ["graduationYear", "Graduation Year"],
                ["percentage", "CGPA / Percentage"],
              ].map(([name, label]) => (
                <div className="form-group" key={name}>
                  <label>{label}</label>
                  <input
                    name={name}
                    value={item[name] || ""}
                    onChange={(e) =>
                      handleArrayChange("education", index, e)
                    }
                  />
                </div>
              ))}
            </div>
          ))}

          <hr />

          <h2>Experience</h2>

          {resume.experience?.map((item, index) => (
            <div key={index}>
              {[
                ["jobTitle", "Job Title"],
                ["company", "Company"],
                ["duration", "Duration"],
                ["description", "Description"],
              ].map(([name, label]) => (
                <div className="form-group" key={name}>
                  <label>{label}</label>
                  <input
                    name={name}
                    value={item[name] || ""}
                    onChange={(e) =>
                      handleArrayChange("experience", index, e)
                    }
                  />
                </div>
              ))}
            </div>
          ))}

          <hr />

          <h2>Skills</h2>

          <div className="form-group">
            <label>Technical Skills (comma separated)</label>
            <input
              value={resume.skills?.technical?.join(", ") || ""}
              onChange={(e) =>
                handleSkillChange("technical", e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label>Soft Skills (comma separated)</label>
            <input
              value={resume.skills?.soft?.join(", ") || ""}
              onChange={(e) =>
                handleSkillChange("soft", e.target.value)
              }
            />
          </div>

          <hr />

          <h2>Projects</h2>

          {resume.projects?.map((item, index) => (
            <div key={index}>
              {[
                ["projectName", "Project Name"],
                ["technologies", "Technologies"],
                ["description", "Description"],
                ["projectLink", "Project Link"],
              ].map(([name, label]) => (
                <div className="form-group" key={name}>
                  <label>{label}</label>
                  <input
                    name={name}
                    value={item[name] || ""}
                    onChange={(e) =>
                      handleArrayChange("projects", index, e)
                    }
                  />
                </div>
              ))}
            </div>
          ))}

          {error && <p className="error-message">{error}</p>}

          <button type="submit" className="save-changes-btn">
            Save Changes
          </button>

        </form>
      </main>
    </div>
  );
}

export default EditResume;