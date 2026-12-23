import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../styles/CreateResume.css";

function CreateResume() {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Personal Information
  const [personal, setPersonal] = useState({
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
  });

  // Profile Photo
  const [profilePhoto, setProfilePhoto] = useState(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Please select a valid image!");
        return;
      }

      const reader = new FileReader();

      reader.onloadend = () => {
        const imageData = reader.result;

        setProfilePhoto(imageData);

        setPersonal((prev) => ({
          ...prev,
          photo: imageData,
        }));
      };

      reader.readAsDataURL(file);
    }
  };

  // Education
  const [education, setEducation] = useState([
    {
      college: "",
      degree: "",
      department: "",
      graduationYear: "",
      percentage: "",
    },
  ]);

  const handleEducationChange = (index, e) => {
    const { name, value } = e.target;

    setEducation((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [name]: value } : item
      )
    );
  };

  const addEducation = () => {
    setEducation((prev) => [
      ...prev,
      {
        college: "",
        degree: "",
        department: "",
        graduationYear: "",
        percentage: "",
      },
    ]);
  };

  const removeEducation = (index) => {
    setEducation((prev) => prev.filter((_, i) => i !== index));
  };

  // Experience
  const [experience, setExperience] = useState([
    {
      jobTitle: "",
      company: "",
      duration: "",
      description: "",
    },
  ]);

  const handleExperienceChange = (index, e) => {
    const { name, value } = e.target;

    setExperience((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [name]: value } : item
      )
    );
  };

  const addExperience = () => {
    setExperience((prev) => [
      ...prev,
      {
        jobTitle: "",
        company: "",
        duration: "",
        description: "",
      },
    ]);
  };

  const removeExperience = (index) => {
    setExperience((prev) => prev.filter((_, i) => i !== index));
  };

  // Skills
  const [skills, setSkills] = useState({
    technical: [],
    soft: [],
  });

  const [skillInputs, setSkillInputs] = useState({
    technical: "",
    soft: "",
  });

  const addSkill = (type) => {
    const value = skillInputs[type].trim();

    if (!value) return;

    setSkills((prev) => ({
      ...prev,
      [type]: [...prev[type], value],
    }));

    setSkillInputs((prev) => ({
      ...prev,
      [type]: "",
    }));
  };

  const removeSkill = (type, index) => {
    setSkills((prev) => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index),
    }));
  };

  // Projects
  const [projects, setProjects] = useState([
    {
      projectName: "",
      technologies: "",
      description: "",
      projectLink: "",
    },
  ]);

  const handleProjectChange = (index, e) => {
    const { name, value } = e.target;

    setProjects((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [name]: value } : item
      )
    );
  };

  const addProject = () => {
    setProjects((prev) => [
      ...prev,
      {
        projectName: "",
        technologies: "",
        description: "",
        projectLink: "",
      },
    ]);
  };

  const removeProject = (index) => {
    setProjects((prev) => prev.filter((_, i) => i !== index));
  };

  // Personal Information Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setPersonal((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Personal Information Validation
  const validatePersonal = () => {
    if (!personal.fullName.trim()) {
      return "Please enter your full name.";
    }

    if (!personal.email.trim()) {
      return "Please enter your email.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(personal.email)) {
      return "Please enter a valid email address.";
    }

    if (!personal.phone.trim()) {
      return "Please enter your phone number.";
    }

    const phonePattern = /^\+?[0-9\s()-]{10,15}$/;

    if (!phonePattern.test(personal.phone)) {
      return "Please enter a valid phone number.";
    }

    if (!personal.summary.trim()) {
      return "Please enter your professional summary.";
    }

    return "";
  };

  // Steps
  const steps = [
    "Personal",
    "Education",
    "Experience",
    "Skills",
    "Preview",
  ];

  // Next Step

  const handleNext = () => {
    setError("");

    if (currentStep === 1) {
      const validationError = validatePersonal();

      if (validationError) {
        setError(validationError);
        return;
      }
    }

    setCurrentStep((prev) => Math.min(prev + 1, 5));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };


  // Previous Step
  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Save Resume API
  const handleSaveResume = async () => {
    try {
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login again!");
        return;
      }

      setSaving(true);

      const resumeData = {
        title: `${personal.fullName}'s Resume`,
        personal,

        education: education.filter(
          (item) =>
            item.college ||
            item.degree ||
            item.department ||
            item.graduationYear ||
            item.percentage
        ),

        experience: experience.filter(
          (item) =>
            item.jobTitle ||
            item.company ||
            item.duration ||
            item.description
        ),

        skills,

        projects: projects.filter(
          (item) =>
            item.projectName ||
            item.technologies ||
            item.description ||
            item.projectLink
        ),

        templateId: localStorage.getItem("selectedTemplate") || "1",
      };

      const response = await fetch(
        "https://online-resume-builder-backend.onrender.com/api/resumes",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(resumeData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to save resume!"
        );
      }

      alert("Resume saved successfully!");

      navigate("/dashboard");

    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  };
  useEffect(() => {
    const fetchProfilePhoto = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://online-resume-builder-backend.onrender.com/api/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          console.error("Failed to load profile photo");
          return;
        }

        const savedPhoto = data.user.profilePhoto || null;

        if (savedPhoto) {
          setProfilePhoto(savedPhoto);

          setPersonal((prev) => ({
            ...prev,
            photo: savedPhoto,
          }));
        }
      } catch (error) {
        console.error("Profile photo fetch error:", error);
      }
    };

    fetchProfilePhoto();
  }, []);
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="create-resume-content">

        <div className="create-resume-header">
          <h1>Create Your Resume</h1>
          <p>Build your professional resume step by step.</p>
        </div>

        <div className="resume-main-layout">

          {/* LEFT SIDE */}
          <div className="resume-left">

            {/* STEP NAVIGATION */}
            <div className="resume-steps">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className={`resume-step ${currentStep === index + 1 ? "active" : ""
                    }`}
                >
                  <span>{index + 1}</span>
                  {step}
                </div>
              ))}
            </div>

            {/* FORM CARD */}
            <div className="resume-form-card">

              {/* STEP 1: PERSONAL */}
              {currentStep === 1 && (
                <>
                  <h2>Personal Information</h2>
                  <p>Enter your basic personal details.</p>

                  <div className="photo-upload-section">
                    <label>Profile Photo</label>

                    <div className="photo-upload-box">
                      {profilePhoto ? (
                        <img
                          src={profilePhoto}
                          alt="Profile"
                          className="profile-photo-preview"
                          onLoad={(e) => {
                            console.log("Photo width:", e.target.naturalWidth);
                            console.log("Photo height:", e.target.naturalHeight);
                          }}
                        />
                      ) : (
                        <div className="photo-placeholder">
                          <span>📷</span>
                          <p>Upload Photo</p>
                        </div>
                      )}

                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                      />
                    </div>

                    {profilePhoto && (
                      <button
                        type="button"
                        className="remove-photo-btn"
                        onClick={() => {
                          setProfilePhoto(null);
                          setPersonal((prev) => ({
                            ...prev,
                            photo: "",
                          }));
                        }}
                      >
                        Remove Photo
                      </button>
                    )}
                  </div>

                  {[
                    {
                      label: "Full Name *",
                      name: "fullName",
                      placeholder: "Enter your full name",
                    },
                    {
                      label: "Job Title",
                      name: "jobTitle",
                      placeholder: "eg: Frontend Developer",
                    },
                    {
                      label: "Email *",
                      name: "email",
                      placeholder: "Enter your email",
                    },
                    {
                      label: "Phone *",
                      name: "phone",
                      placeholder: "Enter your phone number",
                    },
                    {
                      label: "Location",
                      name: "location",
                      placeholder: "City, State",
                    },
                  ].map((field) => (
                    <div className="form-group" key={field.name}>
                      <label>{field.label}</label>

                      <input
                        type="text"
                        name={field.name}
                        value={personal[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                      />
                    </div>
                  ))}

                  <div className="form-group">
                    <label>Professional Summary *</label>

                    <textarea
                      name="summary"
                      value={personal.summary}
                      onChange={handleChange}
                      placeholder="Write a short professional summary..."
                    />
                  </div>
                </>
              )}

              {/* STEP 2: EDUCATION */}
              {currentStep === 2 && (
                <>
                  <h2>Education Details</h2>
                  <p>Add your academic qualifications.</p>

                  {education.map((item, index) => (
                    <div className="education-item" key={index}>
                      <h3>Education {index + 1}</h3>

                      {[
                        ["college", "College / Institution", "Enter college name"],
                        ["degree", "Degree", "eg: B.Sc"],
                        ["department", "Department", "eg: Computer Science"],
                        ["graduationYear", "Graduation Year", "eg: 2026"],
                        ["percentage", "CGPA / Percentage", "Enter CGPA or percentage"],
                      ].map(([name, label, placeholder]) => (
                        <div className="form-group" key={name}>
                          <label>{label}</label>

                          <input
                            type="text"
                            name={name}
                            value={item[name]}
                            onChange={(e) =>
                              handleEducationChange(index, e)
                            }
                            placeholder={placeholder}
                          />
                        </div>
                      ))}

                      {education.length > 1 && (
                        <button
                          type="button"
                          className="remove-education-btn"
                          onClick={() => removeEducation(index)}
                        >
                          Remove Education
                        </button>
                      )}
                    </div>
                  ))}

                  <button
                    type="button"
                    className="add-education-btn"
                    onClick={addEducation}
                  >
                    + Add Education
                  </button>
                </>
              )}

              {/* STEP 3: EXPERIENCE */}
              {currentStep === 3 && (
                <>
                  <h2>Experience Details</h2>
                  <p>Add your internship or work experience (optional).</p>

                  {experience.map((item, index) => (
                    <div className="education-item" key={index}>
                      <h3>Experience {index + 1}</h3>

                      {[
                        ["jobTitle", "Job Title", "eg: Frontend Developer Intern"],
                        ["company", "Company Name", "Enter company name"],
                        ["duration", "Duration", "eg: 3 Months"],
                      ].map(([name, label, placeholder]) => (
                        <div className="form-group" key={name}>
                          <label>{label}</label>

                          <input
                            type="text"
                            name={name}
                            value={item[name]}
                            onChange={(e) =>
                              handleExperienceChange(index, e)
                            }
                            placeholder={placeholder}
                          />
                        </div>
                      ))}

                      <div className="form-group">
                        <label>Description</label>

                        <textarea
                          name="description"
                          value={item.description}
                          onChange={(e) =>
                            handleExperienceChange(index, e)
                          }
                          placeholder="Describe your responsibilities..."
                        />
                      </div>

                      {experience.length > 1 && (
                        <button
                          type="button"
                          className="remove-education-btn"
                          onClick={() => removeExperience(index)}
                        >
                          Remove Experience
                        </button>
                      )}
                    </div>
                  ))}

                  <button
                    type="button"
                    className="add-education-btn"
                    onClick={addExperience}
                  >
                    + Add Experience
                  </button>
                </>
              )}

              {/* STEP 4: SKILLS AND PROJECTS */}
              {currentStep === 4 && (
                <>
                  <h2>Skills</h2>
                  <p>Add your technical and soft skills.</p>

                  {/* TECHNICAL SKILLS */}
                  <div className="skill-section">
                    <h3>Technical Skills</h3>

                    <div className="skill-input-group">
                      <input
                        type="text"
                        value={skillInputs.technical}
                        onChange={(e) =>
                          setSkillInputs((prev) => ({
                            ...prev,
                            technical: e.target.value,
                          }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addSkill("technical");
                          }
                        }}
                        placeholder="Enter technical skill eg: HTML"
                      />

                      <button
                        type="button"
                        onClick={() => addSkill("technical")}
                      >
                        + Add
                      </button>
                    </div>

                    <div className="skill-tags">
                      {skills.technical.map((skill, index) => (
                        <span className="skill-tag" key={index}>
                          {skill}

                          <button
                            type="button"
                            onClick={() =>
                              removeSkill("technical", index)
                            }
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* SOFT SKILLS */}
                  <div className="skill-section">
                    <h3>Soft Skills</h3>

                    <div className="skill-input-group">
                      <input
                        type="text"
                        value={skillInputs.soft}
                        onChange={(e) =>
                          setSkillInputs((prev) => ({
                            ...prev,
                            soft: e.target.value,
                          }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addSkill("soft");
                          }
                        }}
                        placeholder="Enter soft skill eg: Teamwork"
                      />

                      <button
                        type="button"
                        onClick={() => addSkill("soft")}
                      >
                        + Add
                      </button>
                    </div>

                    <div className="skill-tags">
                      {skills.soft.map((skill, index) => (
                        <span className="skill-tag" key={index}>
                          {skill}

                          <button
                            type="button"
                            onClick={() => removeSkill("soft", index)}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* PROJECTS */}
                  <div className="projects-section">
                    <h3>Projects</h3>
                    <p>Add your academic or personal projects.</p>

                    {projects.map((item, index) => (
                      <div className="education-item" key={index}>
                        <h3>Project {index + 1}</h3>

                        {[
                          ["projectName", "Project Name", "Enter project name"],
                          ["technologies", "Technologies Used", "eg: React, Node.js"],
                          ["projectLink", "Project Link (Optional)", "https://github.com/yourproject"],
                        ].map(([name, label, placeholder]) => (
                          <div className="form-group" key={name}>
                            <label>{label}</label>

                            <input
                              type="text"
                              name={name}
                              value={item[name]}
                              onChange={(e) =>
                                handleProjectChange(index, e)
                              }
                              placeholder={placeholder}
                            />
                          </div>
                        ))}

                        <div className="form-group">
                          <label>Project Description</label>

                          <textarea
                            name="description"
                            value={item.description}
                            onChange={(e) =>
                              handleProjectChange(index, e)
                            }
                            placeholder="Describe your project..."
                          />
                        </div>

                        {projects.length > 1 && (
                          <button
                            type="button"
                            className="remove-education-btn"
                            onClick={() => removeProject(index)}
                          >
                            Remove Project
                          </button>
                        )}
                      </div>
                    ))}

                    <button
                      type="button"
                      className="add-education-btn"
                      onClick={addProject}
                    >
                      + Add Project
                    </button>
                  </div>
                </>
              )}

              {/* STEP 5: FINAL PREVIEW */}
              {currentStep === 5 && (
                <div className="final-preview">
                  <h2>Resume Preview</h2>
                  <p>Review your resume information.</p>

                  <div className="final-resume">
                    {profilePhoto && (
                      <img
                        src={profilePhoto}
                        alt="Profile"
                        className="resume-profile-photo"
                      />
                    )}

                    <h1>{personal.fullName || "Your Name"}</h1>
                    <h3>{personal.jobTitle || "Your Job Title"}</h3>

                    <p>
                      {personal.email} | {personal.phone} | {personal.location}
                    </p>

                    <hr />

                    <h2>Professional Summary</h2>
                    <p>{personal.summary || "No summary added."}</p>

                    <hr />

                    <h2>Education</h2>

                    {education.map((item, index) => (
                      <div key={index}>
                        <h3>{item.degree}</h3>
                        <p>{item.department}</p>
                        <p>{item.college}</p>
                        <p>{item.graduationYear}</p>
                        <p>{item.percentage}</p>
                      </div>
                    ))}

                    <hr />

                    <h2>Experience</h2>

                    {experience.map((item, index) => (
                      <div key={index}>
                        <h3>{item.jobTitle}</h3>
                        <p>{item.company}</p>
                        <p>{item.duration}</p>
                        {item.description && (
                          <p>
                            <strong>Description:</strong> {item.description}
                          </p>
                        )}
                      </div>
                    ))}

                    <hr />

                    <h2>Technical Skills</h2>
                    <p>
                      {skills.technical.length > 0
                        ? skills.technical.join(" • ")
                        : "No technical skills added."}
                    </p>

                    <h2>Soft Skills</h2>
                    <p>
                      {skills.soft.length > 0
                        ? skills.soft.join(" • ")
                        : "No soft skills added."}
                    </p>

                    <hr />

                    <h2>Projects</h2>

                    {projects.map((item, index) => (
                      <div className="final-project" key={index}>
                        {item.projectName && <h3>{item.projectName}</h3>}

                        {item.technologies && (
                          <p>
                            <strong>Technologies: </strong>
                            {item.technologies}
                          </p>
                        )}

                        {item.description && (
                          <p>
                            <strong>Description: </strong>
                            {item.description}
                          </p>
                        )}

                        {item.projectLink && (
                          <p>
                            <strong>Project Link: </strong>
                            {item.projectLink}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ERROR MESSAGE */}
              {error && <p className="form-error">{error}</p>}

              {/* BACK, NEXT AND SAVE BUTTONS */}
              <div className="step-buttons">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={currentStep === 1 || saving}
                >
                  ← Back
                </button>

                {currentStep < 5 && (
                  <button
                    type="button"
                    onClick={handleNext}
                  >
                    Next →
                  </button>
                )}

                {currentStep === 5 && (
                  <button
                    type="button"
                    onClick={handleSaveResume}
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save Resume"}
                  </button>
                )}
              </div>

            </div>
          </div>

          {/* RIGHT SIDE: LIVE PREVIEW */}
          <div className="resume-right">
            <div className="resume-preview-card">
              <h3>Live Preview</h3>

              <div className="preview-placeholder">

                {profilePhoto && (
                  <img
                    src={profilePhoto}
                    alt="Profile"
                    className="resume-profile-photo"
                  />
                )}

                <h2>{personal.fullName || "Your Name"}</h2>
                <h4>{personal.jobTitle || "Your Job Title"}</h4>

                <div className="preview-contact">
                  <p>✉ {personal.email || "Your Email"}</p>
                  <p>☎ {personal.phone || "Your Phone"}</p>
                  <p>📍 {personal.location || "Your Location"}</p>
                </div>

                <hr />

                <h3>About Me</h3>
                <p>
                  {personal.summary ||
                    "Your professional summary will appear here."}
                </p>

                <hr />

                <h3>Education</h3>

                {education.map((item, index) => (
                  <div key={index}>
                    <h4>{item.degree || "Your Degree"}</h4>
                    <p>{item.department || "Your Department"}</p>
                    <p>{item.college || "Your College"}</p>
                    <p>{item.graduationYear || "Graduation Year"}</p>
                    {item.percentage && <p>{item.percentage}</p>}
                  </div>
                ))}

                <hr />

                <h3>Experience</h3>

                {experience.some(
                  (item) => item.jobTitle || item.company
                ) ? (
                  experience.map((item, index) => (
                    <div key={index}>
                      {item.jobTitle && <h4>{item.jobTitle}</h4>}
                      {item.company && <p>{item.company}</p>}
                      {item.duration && <p>{item.duration}</p>}
                      {item.description && <p>{item.description}</p>}
                    </div>
                  ))
                ) : (
                  <p>No experience added yet.</p>
                )}

                <hr />

                <h3>Technical Skills</h3>
                <p>
                  {skills.technical.length > 0
                    ? skills.technical.join(" • ")
                    : "Your technical skills"}
                </p>

                <h3>Soft Skills</h3>
                <p>
                  {skills.soft.length > 0
                    ? skills.soft.join(" • ")
                    : "Your soft skills"}
                </p>

                <hr />

                <h2>Projects</h2>

                {projects.some(
                  (item) =>
                    item.projectName ||
                    item.technologies ||
                    item.description
                ) ? (
                  projects.map((item, index) => (
                    <div key={index}>
                      {item.projectName && <h3>{item.projectName}</h3>}

                      {item.technologies && (
                        <p>
                          <strong>Technologies:</strong>{" "}
                          {item.technologies}
                        </p>
                      )}

                      {item.description && (
                        <p>
                          <strong>Description:</strong>{" "}
                          {item.description}
                        </p>
                      )}

                      {item.projectLink && (
                        <p>
                          <strong>Project Link:</strong>{" "}
                          {item.projectLink}
                        </p>
                      )}
                    </div>
                  ))
                ) : (
                  <p>Your projects will appear here.</p>
                )}

              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default CreateResume;