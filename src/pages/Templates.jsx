import { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../styles/Templates.css";

function Templates() {
  const [selectedTemplate, setSelectedTemplate] = useState(() => {
    return Number(localStorage.getItem("selectedTemplate")) || 1;
  });
  const handleSelectTemplate = (id) => {
    setSelectedTemplate(id);
    localStorage.setItem("selectedTemplate", id);
  };
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [previewHTML, setPreviewHTML] = useState("");
  const templates = [
    { id: 1, name: "Professional", category: "Corporate", color: "#35136f" },
    { id: 2, name: "Modern", category: "Creative", color: "#2563eb" },
    { id: 3, name: "Minimal", category: "Simple", color: "#374151" },
    { id: 4, name: "Classic", category: "Corporate", color: "#166534" },
    { id: 5, name: "Creative", category: "Creative", color: "#db2777" },
    { id: 6, name: "Elegant", category: "Simple", color: "#92400e" },
    { id: 7, name: "Executive", category: "Corporate", color: "#0f766e" },
    { id: 8, name: "Modern Blue", category: "Modern", color: "#1d4ed8" },
    { id: 9, name: "Simple Black", category: "Simple", color: "#111827" },
    { id: 10, name: "Premium", category: "Creative", color: "#7c3aed" },
  ];

  const sections = ["PROFILE", "EDUCATION", "EXPERIENCE", "SKILLS", "PROJECTS"];

  const renderDefaultTemplate = (template) => (
    <>
      <div className="sample-header">
        <div className="sample-avatar"></div>

        <div>
          <h3>JOHN SMITH</h3>
          <p>Frontend Developer</p>
        </div>
      </div>

      <div className="sample-contact">
        johnsmith@email.com | +91 9876543210
        <br />
        Coimbatore, Tamil Nadu
      </div>

      {sections.map((section) => (
        <div className="sample-section" key={section}>
          <h4>{section}</h4>
          <p>
            Experienced professional with knowledge of modern technologies
            and application development.
          </p>
          <div className="sample-line"></div>
          <div className="sample-line short"></div>
        </div>
      ))}
    </>
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="templates-content">
        <div className="templates-header">
          <div>
            <h1>Resume Templates</h1>
            <p>Choose a professional design for your next opportunity.</p>
          </div>

          <Link to="/create-resume" className="template-create-btn">
            + Create Resume
          </Link>
        </div>

        <div className="template-summary">
          <h3>Available Templates</h3>
          <span>10 Professional Designs</span>
        </div>

        <div className="templates-grid">
          {templates.map((template) => (
            <div
              className={`template-card ${selectedTemplate === template.id ? "selected" : ""
                }`}
              key={template.id}
            >
              {/* A4 Preview */}
              <div className="template-preview-frame">
                <div
                  className={`sample-resume template-design-${template.id}`}
                  style={{ "--template-color": template.color }}
                >
                  {/* TEMPLATE 1 - PROFESSIONAL */}
                  {template.id === 1 && (
                    <div className="professional-preview">
                      <div className="professional-heading">
                        <h2>JOHN SMITH</h2>
                        <h4>FRONTEND DEVELOPER</h4>
                        <p>johnsmith@email.com | +91 9876543210</p>
                        <p>Coimbatore, Tamil Nadu</p>
                      </div>

                      <div className="professional-section">
                        <h3>PROFESSIONAL SUMMARY</h3>
                        <p>
                          Motivated developer with experience in building
                          responsive websites and modern web applications.
                        </p>
                      </div>

                      <div className="professional-section">
                        <h3>WORK EXPERIENCE</h3>
                        <h5>Frontend Developer</h5>
                        <p>ABC Technologies | 2024 - Present</p>
                        <p>
                          Developed responsive web applications using React.
                        </p>
                      </div>

                      <div className="professional-section">
                        <h3>EDUCATION</h3>
                        <h5>Bachelor of Computer Science</h5>
                        <p>ABC College | 2021 - 2024</p>
                      </div>

                      <div className="professional-section">
                        <h3>TECHNICAL SKILLS</h3>
                        <p>HTML | CSS | JavaScript | React | Node.js</p>
                      </div>

                      <div className="professional-section">
                        <h3>PROJECTS</h3>
                        <h5>Online Resume Builder</h5>
                        <p>Developed a resume builder using React and MERN.</p>
                      </div>
                    </div>
                  )}
                  {/* TEMPLATE 2 - MODERN */}
                  {template.id === 2 && (
                    <div className="modern-preview">

                      <div className="modern-sidebar">
                        <div className="modern-avatar">JS</div>
                        <h3>JOHN SMITH</h3>
                        <p className="modern-role">Frontend Developer</p>

                        <div className="modern-side-section">
                          <h4>CONTACT</h4>
                          <p>johnsmith@email.com</p>
                          <p>+91 9876543210</p>
                          <p>Coimbatore, India</p>
                        </div>

                        <div className="modern-side-section">
                          <h4>SKILLS</h4>
                          <p>HTML</p>
                          <p>CSS</p>
                          <p>JavaScript</p>
                          <p>React.js</p>
                          <p>Node.js</p>
                        </div>

                        <div className="modern-side-section">
                          <h4>LANGUAGES</h4>
                          <p>English</p>
                          <p>Tamil</p>
                        </div>
                      </div>

                      <div className="modern-main">
                        <div className="modern-main-section">
                          <h2>PROFILE</h2>
                          <p>Passionate frontend developer experienced in creating responsive websites and web applications.</p>
                        </div>

                        <div className="modern-main-section">
                          <h2>EXPERIENCE</h2>
                          <h4>Frontend Developer</h4>
                          <p>ABC Technologies | 2024 - Present</p>
                          <p>Developed modern web applications using React.</p>
                        </div>

                        <div className="modern-main-section">
                          <h2>EDUCATION</h2>
                          <h4>Bachelor of Computer Science</h4>
                          <p>ABC College | 2021 - 2024</p>
                        </div>

                        <div className="modern-main-section">
                          <h2>PROJECTS</h2>
                          <h4>Online Resume Builder</h4>
                          <p>Built a resume builder using React and MERN.</p>
                        </div>
                      </div>

                    </div>
                  )}
                  {/* TEMPLATE 3 - MINIMAL */}
                  {template.id === 3 && (
                    <div className="minimal-preview">
                      <div className="minimal-header">
                        <h2>JOHN SMITH</h2>
                        <p>FRONTEND DEVELOPER</p>
                        <span>
                          johnsmith@email.com | +91 9876543210
                        </span>
                        <span>Coimbatore, Tamil Nadu</span>
                      </div>

                      {sections.map((section) => (
                        <div className="minimal-section" key={section}>
                          <h4>{section}</h4>
                          <h5>Frontend Developer</h5>
                          <p>
                            Experienced in creating modern web applications
                            and responsive websites.
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {/* TEMPLATE 4 - CLASSIC */}
                  {template.id === 4 && (
                    <div className="classic-preview">
                      <div className="classic-header">
                        <h1>JOHN SMITH</h1>
                        <h3>PROFESSIONAL DEVELOPER</h3>
                        <p>johnsmith@email.com | +91 9876543210</p>
                        <p>Coimbatore, Tamil Nadu</p>
                      </div>

                      <div className="classic-section">
                        <h2>CAREER OBJECTIVE</h2>
                        <p>
                          Dedicated professional seeking an opportunity to contribute
                          technical skills and deliver quality results.
                        </p>
                      </div>

                      <div className="classic-section">
                        <h2>WORK EXPERIENCE</h2>
                        <h3>Frontend Developer</h3>
                        <p>ABC Technologies | 2024 - Present</p>
                        <p>Developed responsive websites using modern technologies.</p>
                      </div>

                      <div className="classic-section">
                        <h2>EDUCATION</h2>
                        <h3>Bachelor of Computer Science</h3>
                        <p>ABC College | 2021 - 2024</p>
                      </div>

                      <div className="classic-section">
                        <h2>TECHNICAL SKILLS</h2>
                        <p>HTML, CSS, JavaScript, React.js, Node.js</p>
                      </div>

                      <div className="classic-section">
                        <h2>PROJECTS</h2>
                        <h3>Online Resume Builder</h3>
                        <p>Developed a resume builder using React and MERN.</p>
                      </div>
                    </div>
                  )}
                  {/* TEMPLATE 5 - CREATIVE */}
                  {template.id === 5 && (
                    <div className="creative-preview">

                      <div className="creative-header">
                        <h1>JOHN SMITH</h1>
                        <h3>CREATIVE WEB DEVELOPER</h3>
                        <p>Building digital experiences with creativity</p>
                      </div>

                      <div className="creative-body">

                        {/* LEFT COLUMN */}
                        <div className="creative-left">

                          <section>
                            <h2>CONTACT</h2>
                            <p>johnsmith@email.com</p>
                            <p>+91 9876543210</p>
                            <p>Coimbatore, Tamil Nadu</p>
                          </section>

                          <section>
                            <h2>SKILLS</h2>
                            <p>HTML & CSS</p>
                            <p>JavaScript</p>
                            <p>React.js</p>
                            <p>Node.js</p>
                            <p>UI Design</p>
                          </section>

                          <section>
                            <h2>EDUCATION</h2>
                            <h3>B.Sc Computer Science</h3>
                            <p>ABC College</p>
                            <p>2021 - 2024</p>
                          </section>

                        </div>

                        {/* RIGHT COLUMN */}
                        <div className="creative-right">

                          <section>
                            <h2>PROFILE</h2>
                            <p>
                              Creative and passionate developer with experience
                              in building responsive websites and modern web applications.
                            </p>
                          </section>

                          <section>
                            <h2>EXPERIENCE</h2>
                            <h3>Frontend Developer</h3>
                            <p>ABC Technologies | 2024 - Present</p>
                            <p>
                              Developed responsive web applications using React.js,
                              JavaScript and modern CSS.
                            </p>
                          </section>

                          <section>
                            <h2>PROJECTS</h2>
                            <h3>Online Resume Builder</h3>
                            <p>
                              Created a resume builder application using React
                              with multiple professional templates.
                            </p>

                            <h3>FoodiePlace</h3>
                            <p>Developed a QR code-based food ordering application.</p>
                          </section>

                          <section>
                            <h2>INTERESTS</h2>
                            <p>Web Design • Technology • Learning</p>
                          </section>

                        </div>

                      </div>
                    </div>
                  )}

                  {/* TEMPLATE 6 - ELEGANT */}
                  {template.id === 6 && (
                    <div className="elegant-preview">

                      <div className="elegant-header">
                  

                        <h1>JOHN SMITH</h1>
                        <h3>SOFTWARE DEVELOPER</h3>

                        <div className="elegant-contact">
                          <span>johnsmith@email.com</span>
                          <span>+91 9876543210</span>
                          <span>Coimbatore, Tamil Nadu</span>
                        </div>
                      </div>

                      <div className="elegant-content">

                        <section>
                          <h2>PROFILE</h2>
                          <p>
                            Dedicated software developer with a passion for creating
                            elegant digital experiences and responsive applications.
                          </p>
                        </section>

                        <section>
                          <h2>WORK EXPERIENCE</h2>
                          <h3>Frontend Developer</h3>
                          <p className="elegant-muted">ABC Technologies | 2024 - Present</p>
                          <p>
                            Developed user-friendly websites using React.js,
                            JavaScript, HTML and CSS.
                          </p>
                        </section>

                        <section>
                          <h2>EDUCATION</h2>
                          <h3>Bachelor of Computer Science</h3>
                          <p className="elegant-muted">ABC College | 2021 - 2024</p>
                        </section>

                        <section>
                          <h2>CORE SKILLS</h2>
                          <div className="elegant-skills">
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>JavaScript</span>
                            <span>React.js</span>
                            <span>Node.js</span>
                            <span>MongoDB</span>
                          </div>
                        </section>

                        <section>
                          <h2>SELECTED PROJECTS</h2>
                          <h3>Online Resume Builder</h3>
                          <p>Built a resume builder application using React and MERN.</p>

                          <h3>FoodiePlace</h3>
                          <p>Created a QR-based food ordering application.</p>
                        </section>

                      </div>
                    </div>
                  )}

                  {/* TEMPLATE 7 - EXECUTIVE */}
                  {template.id === 7 && (
                    <div className="executive-preview">

                      <header className="executive-top">
                        <span>PROFESSIONAL PROFILE</span>
                        <h1>JOHN SMITH</h1>
                        <h3>SOFTWARE DEVELOPER</h3>
                        <p>johnsmith@email.com | +91 9876543210</p>
                        <p>Coimbatore, Tamil Nadu</p>
                      </header>

                      <div className="executive-summary">
                        <h2>EXECUTIVE SUMMARY</h2>
                        <p>
                          Results-driven professional with strong technical
                          knowledge and experience in developing modern
                          applications and delivering quality solutions.
                        </p>
                      </div>

                      <div className="executive-columns">

                        <div className="executive-left">

                          <section>
                            <h2>PROFESSIONAL EXPERIENCE</h2>
                            <h3>Frontend Developer</h3>
                            <p className="executive-date">ABC Technologies | 2024 - Present</p>
                            <p>Developed responsive web applications using React.js.</p>

                            <h3>Junior Web Developer</h3>
                            <p className="executive-date">XYZ Solutions | 2023 - 2024</p>
                            <p>Created websites using HTML, CSS and JavaScript.</p>
                          </section>

                          <section>
                            <h2>MAJOR PROJECTS</h2>
                            <h3>Online Resume Builder</h3>
                            <p>Built a resume builder using React and MERN stack.</p>

                            <h3>FoodiePlace</h3>
                            <p>Created a QR-based food ordering application.</p>
                          </section>

                        </div>

                        <div className="executive-right">

                          <section>
                            <h2>EDUCATION</h2>
                            <h3>B.Sc Computer Science</h3>
                            <p>ABC College | 2021 - 2024</p>
                          </section>

                          <section>
                            <h2>TECHNICAL SKILLS</h2>
                            <div className="executive-tags">
                              <span>HTML</span>
                              <span>CSS</span>
                              <span>JavaScript</span>
                              <span>React.js</span>
                              <span>Node.js</span>
                              <span>MongoDB</span>
                            </div>
                          </section>

                          <section>
                            <h2>ACHIEVEMENTS</h2>
                            <p>Completed frontend development projects.</p>
                            <p>Recognized for teamwork and problem-solving.</p>
                          </section>

                          <section>
                            <h2>LANGUAGES</h2>
                            <p>English</p>
                            <p>Tamil</p>
                          </section>

                        </div>

                      </div>
                    </div>
                  )}

                  {/* TEMPLATE 8 - MODERN BLUE */}
                  {template.id === 8 && (
                    <div className="blue-preview">

                      <header className="blue-header">
                        <div className="blue-header-line"></div>
                        <span>MY PROFESSIONAL PROFILE</span>
                        <h1>JOHN SMITH</h1>
                        <h3>FULL STACK DEVELOPER</h3>
                        <p>johnsmith@email.com | +91 9876543210</p>
                        <p>Coimbatore, Tamil Nadu</p>
                      </header>

                      <section className="blue-section">
                        <h2>ABOUT ME</h2>
                        <p>
                          Passionate developer with experience in creating modern,
                          responsive web applications. Interested in building
                          user-friendly digital solutions.
                        </p>
                      </section>

                      <section className="blue-section">
                        <h2>CAREER JOURNEY</h2>

                        <div className="blue-timeline">
                          <div className="blue-timeline-item">
                            <span>2024 - Present</span>
                            <h3>Frontend Developer</h3>
                            <h4>ABC Technologies</h4>
                            <p>Developing responsive applications using React.js.</p>
                          </div>

                          <div className="blue-timeline-item">
                            <span>2023 - 2024</span>
                            <h3>Junior Web Developer</h3>
                            <h4>XYZ Solutions</h4>
                            <p>Created websites using HTML, CSS and JavaScript.</p>
                          </div>
                        </div>
                      </section>

                      <section className="blue-section">
                        <h2>EDUCATION</h2>
                        <div className="blue-education">
                          <h3>B.Sc Computer Science</h3>
                          <p>ABC College | 2021 - 2024</p>
                        </div>
                      </section>

                      <section className="blue-section">
                        <h2>TECHNICAL EXPERTISE</h2>

                        <div className="blue-skill-grid">
                          <span>HTML & CSS</span>
                          <span>JavaScript</span>
                          <span>React.js</span>
                          <span>Node.js</span>
                          <span>MongoDB</span>
                          <span>Express.js</span>
                        </div>
                      </section>

                      <section className="blue-section">
                        <h2>FEATURED PROJECTS</h2>

                        <div className="blue-project">
                          <h3>Online Resume Builder</h3>
                          <p>Resume creation platform developed using React and MERN.</p>
                        </div>

                        <div className="blue-project">
                          <h3>FoodiePlace</h3>
                          <p>QR code-based food ordering application.</p>
                        </div>
                      </section>

                    </div>
                  )}

                  {/* TEMPLATE 9 - SIMPLE BLACK */}
                  {template.id === 9 && (
                    <div className="black-preview">

                      <header className="black-header">
                        <p className="black-label">CURRICULUM VITAE</p>
                        <h1>JOHN<br />SMITH</h1>
                        <h3>SOFTWARE DEVELOPER</h3>

                        <div className="black-contact">
                          <span>johnsmith@email.com</span>
                          <span>+91 9876543210</span>
                          <span>Coimbatore, Tamil Nadu</span>
                        </div>
                      </header>

                      <section className="black-section">
                        <div className="black-number">01</div>
                        <div>
                          <h2>PROFILE</h2>
                          <p>
                            Passionate software developer focused on building
                            simple, effective and user-friendly digital solutions.
                          </p>
                        </div>
                      </section>

                      <section className="black-section">
                        <div className="black-number">02</div>
                        <div>
                          <h2>EXPERIENCE</h2>
                          <h3>Frontend Developer</h3>
                          <p className="black-muted">ABC Technologies | 2024 - Present</p>
                          <p>Developed responsive websites using React.js and JavaScript.</p>

                          <h3>Junior Web Developer</h3>
                          <p className="black-muted">XYZ Solutions | 2023 - 2024</p>
                          <p>Created web pages using HTML and CSS.</p>
                        </div>
                      </section>

                      <section className="black-section">
                        <div className="black-number">03</div>
                        <div>
                          <h2>EDUCATION</h2>
                          <h3>B.Sc Computer Science</h3>
                          <p>ABC College | 2021 - 2024</p>
                        </div>
                      </section>

                      <section className="black-section">
                        <div className="black-number">04</div>
                        <div>
                          <h2>SKILLS</h2>
                          <p className="black-skill-text">
                            HTML / CSS / JAVASCRIPT / REACT.JS / NODE.JS / MONGODB
                          </p>
                        </div>
                      </section>

                      <section className="black-section">
                        <div className="black-number">05</div>
                        <div>
                          <h2>SELECTED WORK</h2>
                          <h3>Online Resume Builder</h3>
                          <p>Created a resume builder application using React and MERN.</p>

                          <h3>FoodiePlace</h3>
                          <p>Developed a QR-based food ordering application.</p>
                        </div>
                      </section>

                    </div>
                  )}

                  {/* TEMPLATE 10 - PREMIUM */}
                  {template.id === 10 && (
                    <div className="premium-preview">

                      <header className="premium-header">
                        <div className="premium-top-label">PERSONAL BRAND PROFILE</div>

                        <h1>JOHN SMITH</h1>
                        <h3>SOFTWARE DEVELOPER</h3>

                        <div className="premium-contact">
                          <span>johnsmith@email.com</span>
                          <span>+91 9876543210</span>
                          <span>Coimbatore, Tamil Nadu</span>
                        </div>
                      </header>

                      <div className="premium-body">

                        {/* LEFT COLUMN */}
                        <div className="premium-left">

                          <section>
                            <h2>PROFILE</h2>
                            <p>
                              Dedicated developer passionate about creating
                              innovative digital experiences and modern applications.
                            </p>
                          </section>

                          <section>
                            <h2>EDUCATION</h2>
                            <h3>B.Sc Computer Science</h3>
                            <p>ABC College</p>
                            <p>2021 - 2024</p>
                          </section>

                          <section>
                            <h2>EXPERTISE</h2>
                            <div className="premium-skills">
                              <span>HTML</span>
                              <span>CSS</span>
                              <span>JavaScript</span>
                              <span>React.js</span>
                              <span>Node.js</span>
                              <span>MongoDB</span>
                            </div>
                          </section>

                          <section>
                            <h2>LANGUAGES</h2>
                            <p>English</p>
                            <p>Tamil</p>
                          </section>

                        </div>

                        {/* RIGHT COLUMN */}
                        <div className="premium-right">

                          <section>
                            <h2>CAREER EXPERIENCE</h2>

                            <div className="premium-item">
                              <span>2024 - PRESENT</span>
                              <h3>Frontend Developer</h3>
                              <h4>ABC Technologies</h4>
                              <p>
                                Developed responsive web applications using
                                React.js, JavaScript and modern technologies.
                              </p>
                            </div>

                            <div className="premium-item">
                              <span>2023 - 2024</span>
                              <h3>Junior Web Developer</h3>
                              <h4>XYZ Solutions</h4>
                              <p>
                                Created user-friendly websites using HTML,
                                CSS and JavaScript.
                              </p>
                            </div>
                          </section>

                          <section>
                            <h2>FEATURED PROJECTS</h2>

                            <div className="premium-project">
                              <h3>01 / Online Resume Builder</h3>
                              <p>
                                Developed a professional resume builder
                                using React and MERN stack.
                              </p>
                            </div>

                            <div className="premium-project">
                              <h3>02 / FoodiePlace</h3>
                              <p>
                                Created a QR code-based food ordering
                                application.
                              </p>
                            </div>
                          </section>

                          <section>
                            <h2>ACHIEVEMENTS</h2>
                            <p>Successfully completed frontend development projects.</p>
                            <p>Strong teamwork and problem-solving abilities.</p>
                          </section>

                        </div>

                      </div>

                      <footer className="premium-footer">
                        PROFESSIONAL PROFILE • 2026
                      </footer>

                    </div>
                  )}


                </div>
              </div>

              {/* Template Information */}
              <div className="template-card-info">
                <div>
                  <h3>{template.name}</h3>
                  <p>{template.category}</p>
                  <button
                    className="preview-template-btn"
                    onClick={(e) => {
                      const resumeElement = e.currentTarget
                        .closest(".template-card")
                        .querySelector(".sample-resume");

                      setPreviewHTML(resumeElement.outerHTML);
                      setPreviewTemplate(template);
                    }}
                  >
                    Preview
                  </button>
                </div>

                {selectedTemplate === template.id && (
                  <span className="selected-label">Selected</span>
                )}
              </div>

              <button
                type="button"
                className={
                  selectedTemplate === template.id
                    ? "template-selected-btn"
                    : "template-select-btn"
                }
                onClick={() => handleSelectTemplate(template.id)}
              >
                {selectedTemplate === template.id
                  ? "✓ Selected"
                  : "Select Template"}
              </button>
            </div>
          ))}
        </div>
        {previewTemplate && (
          <div
            className="preview-modal-overlay"
            onClick={() => setPreviewTemplate(null)}
          >
            <div
              className="preview-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="preview-modal-header">
                <h2>{previewTemplate.name} Resume Preview</h2>

                <button
                  onClick={() => setPreviewTemplate(null)}
                  className="preview-close-btn"
                >
                  ✕
                </button>
              </div>

              <div
                className="full-a4-preview"
                dangerouslySetInnerHTML={{ __html: previewHTML }}
              />

              <button
                className="modal-select-btn"
                onClick={() => {
                  handleSelectTemplate(previewTemplate.id);
                  setPreviewTemplate(null);
                }}
              >
                Select This Template
              </button>
            </div>
          </div>
        )}
      </main >
    </div >
  );
}

export default Templates;