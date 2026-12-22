import "../styles/Templates.css";

function ResumeTemplate({ resume }) {
  if (!resume) return null;

  const { personal = {}, education = [], experience = [], skills = {}, projects = [] } = resume;

  const technicalSkills = skills.technical || [];
  const softSkills = skills.soft || [];

  const templateId = String(resume.templateId || "1");
  console.log("Selected Template ID:", templateId);
  // Template 1 - Professional
  if (templateId === "1") {
    return (
      <div
        className="sample-resume"
        style={{
          width: "210mm",
          minHeight: "297mm",
          height: "auto",
          maxHeight: "none",
          padding: "15mm",
          boxSizing: "border-box",
          transform: "none",
          overflow: "visible",
          margin: "0 auto",
          background: "white",
        }}
      >
        <div className="professional-preview">

          <div className="professional-heading">
            <h2>{personal.fullName || "Your Name"}</h2>

            <h4>
              {personal.jobTitle || "Your Job Title"}
            </h4>

            <p>
              {personal.email}
              {personal.phone && ` | ${personal.phone}`}
            </p>

            <p>{personal.location}</p>
          </div>

          <div className="professional-section">
            <h3>PROFESSIONAL SUMMARY</h3>
            <p>{personal.summary}</p>
          </div>

          <div className="professional-section">
            <h3>WORK EXPERIENCE</h3>

            {experience.map((exp, index) => (
              <div key={index}>
                <h5>{exp.jobTitle}</h5>
                <p>
                  {exp.company}
                  {exp.duration && ` | ${exp.duration}`}
                </p>
                <p>{exp.description}</p>
              </div>
            ))}
          </div>

          <div className="professional-section">
            <h3>EDUCATION</h3>

            {education.map((edu, index) => (
              <div key={index}>
                <h5>
                  {edu.degree} {edu.department}
                </h5>
                <p>{edu.college}</p>
                <p>
                  {edu.graduationYear}
                  {edu.percentage && ` | ${edu.percentage}`}
                </p>
              </div>
            ))}
          </div>

          <div className="professional-section">
            <h3>TECHNICAL SKILLS</h3>
            <p>{technicalSkills.join(" | ")}</p>
            <p>{softSkills.join(" | ")}</p>
          </div>

          <div className="professional-section">
            <h3>PROJECTS</h3>

            {projects.map((project, index) => (
              <div key={index}>
                <h5>{project.projectName}</h5>
                <p>{project.technologies}</p>
                <p>{project.description}</p>
                {project.projectLink && (
                  <p>{project.projectLink}</p>
                )}
              </div>
            ))}
          </div>

        </div>
      </div>
    );
  }
  // Template 2 - Modern
  if (templateId === "2") {
    return (
      <div
        className="sample-resume"
        style={{
          width: "210mm",
          minHeight: "297mm",
          height: "auto",
          maxHeight: "none",
          padding: "0",
          boxSizing: "border-box",
          transform: "none",
          overflow: "visible",
          margin: "0 auto",
          background: "white",
        }}
      >
        <div className="modern-preview">

          {/* LEFT SIDEBAR */}
          <div className="modern-sidebar">
            <div className="modern-avatar">
              {personal.photo ? (
                <img
                  src={personal.photo}
                  alt="Profile"
                  className="resume-profile-photo"
                />
              ) : (
                personal.fullName
                  ? personal.fullName
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()
                  : "YN"
              )}
            </div>

            <h3>{personal.fullName || "Your Name"}</h3>

            <p className="modern-role">
              {personal.jobTitle || "Your Job Title"}
            </p>

            <div className="modern-side-section">
              <h4>CONTACT</h4>
              <p>{personal.email}</p>
              <p>{personal.phone}</p>
              <p>{personal.location}</p>
            </div>

            <div className="modern-side-section">
              <h4>SKILLS</h4>

              {technicalSkills.map((skill, index) => (
                <p key={index}>{skill}</p>
              ))}

              {softSkills.map((skill, index) => (
                <p key={`soft-${index}`}>{skill}</p>
              ))}
            </div>
          </div>

          {/* RIGHT MAIN CONTENT */}
          <div className="modern-main">

            <div className="modern-main-section">
              <h2>PROFILE</h2>
              <p>{personal.summary}</p>
            </div>

            <div className="modern-main-section">
              <h2>EXPERIENCE</h2>

              {experience.map((exp, index) => (
                <div key={index}>
                  <h4>{exp.jobTitle}</h4>
                  <p>
                    {exp.company}
                    {exp.duration && ` | ${exp.duration}`}
                  </p>
                  <p>{exp.description}</p>
                </div>
              ))}
            </div>

            <div className="modern-main-section">
              <h2>EDUCATION</h2>

              {education.map((edu, index) => (
                <div key={index}>
                  <h4>{edu.degree}</h4>
                  <p>{edu.department}</p>
                  <p>{edu.college}</p>
                  <p>
                    {edu.graduationYear}
                    {edu.percentage && ` | ${edu.percentage}`}
                  </p>
                </div>
              ))}
            </div>

            <div className="modern-main-section">
              <h2>PROJECTS</h2>

              {projects.map((project, index) => (
                <div key={index}>
                  <h4>{project.projectName}</h4>
                  <p>{project.technologies}</p>
                  <p>{project.description}</p>

                  {project.projectLink && (
                    <p>{project.projectLink}</p>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    );
  }
  // Template 3 - Minimal
  if (templateId === "3") {
    return (
      <div
        className="sample-resume"
        style={{
          width: "210mm",
          minHeight: "297mm",
          height: "auto",
          padding: "15mm",
          boxSizing: "border-box",
          overflow: "visible",
          margin: "0 auto",
          background: "white",
        }}
      >
        <div className="minimal-preview">

          <div className="minimal-header">
            <h2>{personal.fullName || "Your Name"}</h2>

            <p>{personal.jobTitle || "Your Job Title"}</p>

            <span>
              {personal.email}
              {personal.phone && ` | ${personal.phone}`}
            </span>

            <span>{personal.location}</span>
          </div>

          {personal.summary && (
            <div className="minimal-section">
              <h4>PROFILE</h4>
              <p>{personal.summary}</p>
            </div>
          )}

          {experience.length > 0 && (
            <div className="minimal-section">
              <h4>EXPERIENCE</h4>

              {experience.map((exp, index) => (
                <div key={index}>
                  <h5>{exp.jobTitle}</h5>
                  <p>{exp.company}</p>
                  <p>{exp.duration}</p>
                  <p>{exp.description}</p>
                </div>
              ))}
            </div>
          )}

          {education.length > 0 && (
            <div className="minimal-section">
              <h4>EDUCATION</h4>

              {education.map((edu, index) => (
                <div key={index}>
                  <h5>{edu.degree} {edu.department}</h5>
                  <p>{edu.college}</p>
                  <p>
                    {edu.graduationYear}
                    {edu.percentage && ` | ${edu.percentage}`}
                  </p>
                </div>
              ))}
            </div>
          )}

          {(technicalSkills.length > 0 || softSkills.length > 0) && (
            <div className="minimal-section">
              <h4>SKILLS</h4>
              <p>{technicalSkills.join(" | ")}</p>
              <p>{softSkills.join(" | ")}</p>
            </div>
          )}

          {projects.length > 0 && (
            <div className="minimal-section">
              <h4>PROJECTS</h4>

              {projects.map((project, index) => (
                <div key={index}>
                  <h5>{project.projectName}</h5>
                  <p>{project.technologies}</p>
                  <p>{project.description}</p>
                  {project.projectLink && (
                    <p>{project.projectLink}</p>
                  )}
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    );
  }
  // Template 4 - Classic
  if (templateId === "4") {
    return (
      <div
        className="sample-resume"
        style={{
          width: "210mm",
          minHeight: "297mm",
          margin: "0 auto",
          padding: "0",
          boxSizing: "border-box",
          background: "white"
        }}
      >
        <div className="classic-resume">

          <header className="classic-resume-header">
            <h1>{personal.fullName}</h1>
            <h3>{personal.jobTitle}</h3>
            <p>{personal.email} | {personal.phone}</p>
            <p>{personal.location}</p>
          </header>

          {personal.summary && (
            <section className="classic-resume-section">
              <h2>CAREER OBJECTIVE</h2>
              <p>{personal.summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section className="classic-resume-section">
              <h2>WORK EXPERIENCE</h2>
              {experience.map((item, index) => (
                <div key={index}>
                  <h3>{item.jobTitle}</h3>
                  <p>{item.company} | {item.duration}</p>
                  <p>{item.description}</p>
                </div>
              ))}
            </section>
          )}

          {education.length > 0 && (
            <section className="classic-resume-section">
              <h2>EDUCATION</h2>
              {education.map((item, index) => (
                <div key={index}>
                  <h3>{item.degree} - {item.department}</h3>
                  <p>{item.college}</p>
                  <p>{item.graduationYear} | {item.percentage}</p>
                </div>
              ))}
            </section>
          )}

          {technicalSkills.length > 0 && (
            <section className="classic-resume-section">
              <h2>TECHNICAL SKILLS</h2>
              <p>{technicalSkills.join(", ")}</p>
            </section>
          )}

          {projects.length > 0 && (
            <section className="classic-resume-section">
              <h2>PROJECTS</h2>
              {projects.map((item, index) => (
                <div key={index}>
                  <h3>{item.projectName}</h3>
                  <p>{item.technologies}</p>
                  <p>{item.description}</p>
                </div>
              ))}
            </section>
          )}

        </div>
      </div>
    );
  }

  // Template 5 - Creative
  if (templateId === "5") {
    return (
      <div
        className="sample-resume"
        style={{
          width: "210mm",
          minHeight: "297mm",
          height: "auto",
          maxHeight: "none",
          padding: "15mm",
          boxSizing: "border-box",
          transform: "none",
          overflow: "visible",
          margin: "0 auto",
          background: "white",
        }}
      >
        <div className="creative-preview">
          <div className="creative-header">
            <h1>{personal.fullName || "Your Name"}</h1>
            <h3>{personal.jobTitle || "Your Job Title"}</h3>
            <p>{personal.summary || ""}</p>
          </div>

          <div className="creative-body">
            <div className="creative-left">
              <section>
                <h2>CONTACT</h2>
                <p>{personal.email}</p>
                <p>{personal.phone}</p>
                <p>{personal.location}</p>
              </section>

              <section>
                <h2>SKILLS</h2>
                {technicalSkills.map((skill, index) => (
                  <p key={index}>{skill}</p>
                ))}
                {softSkills.map((skill, index) => (
                  <p key={`soft-${index}`}>{skill}</p>
                ))}
              </section>

              <section>
                <h2>EDUCATION</h2>
                {education.map((edu, index) => (
                  <div key={index}>
                    <h3>{edu.degree}</h3>
                    <p>{edu.department}</p>
                    <p>{edu.college}</p>
                    <p>{edu.graduationYear}</p>
                    <p>{edu.percentage}</p>
                  </div>
                ))}
              </section>
            </div>

            <div className="creative-right">
              <section>
                <h2>PROFILE</h2>
                <p>{personal.summary}</p>
              </section>

              <section>
                <h2>EXPERIENCE</h2>
                {experience.map((exp, index) => (
                  <div key={index}>
                    <h3>{exp.jobTitle}</h3>
                    <p>{exp.company}</p>
                    <p>{exp.duration}</p>
                    <p>{exp.description}</p>
                  </div>
                ))}
              </section>

              <section>
                <h2>PROJECTS</h2>
                {projects.map((project, index) => (
                  <div key={index}>
                    <h3>{project.projectName}</h3>
                    <p>{project.technologies}</p>
                    <p>{project.description}</p>
                    {project.projectLink && (
                      <p>{project.projectLink}</p>
                    )}
                  </div>
                ))}
              </section>
            </div>
          </div>
        </div>
      </div>
    );
  }
  // Template 6 - Elegant
  if (templateId === "6") {
    return (
      <div
        className="sample-resume"
        style={{
          width: "210mm",
          minHeight: "297mm",
          margin: "0 auto",
          padding: "0",
          background: "#fffdf8",
          boxSizing: "border-box",
        }}
      >
        <div className="elegant-resume">

          {/* HEADER */}
          <header className="elegant-header">

            {/* PROFILE PHOTO */}

            <p className="elegant-label">
              CURRICULUM VITAE
            </p>

            <h1>{personal.fullName || "Your Name"}</h1>

            <h3>{personal.jobTitle || "Your Job Title"}</h3>

            <div className="elegant-contact">
              {personal.email && <span>{personal.email}</span>}
              {personal.phone && <span>{personal.phone}</span>}
              {personal.location && <span>{personal.location}</span>}
            </div>

          </header>

          {/* PROFILE */}
          {personal.summary && (
            <section className="elegant-section">
              <h2>PROFILE</h2>
              <p>{personal.summary}</p>
            </section>
          )}

          {/* EXPERIENCE */}
          {experience.length > 0 && (
            <section className="elegant-section">
              <h2>PROFESSIONAL EXPERIENCE</h2>

              {experience.map((item, index) => (
                <div key={index} className="elegant-item">

                  <h3>{item.jobTitle}</h3>

                  <p className="elegant-subtitle">
                    {item.company}
                    {item.duration && ` | ${item.duration}`}
                  </p>

                  <p>{item.description}</p>

                </div>
              ))}
            </section>
          )}

          {/* EDUCATION */}
          {education.length > 0 && (
            <section className="elegant-section">
              <h2>EDUCATION</h2>

              {education.map((item, index) => (
                <div key={index} className="elegant-item">

                  <h3>
                    {item.degree} - {item.department}
                  </h3>

                  <p>{item.college}</p>

                  <p>
                    {item.graduationYear}
                    {item.percentage && ` | ${item.percentage}`}
                  </p>

                </div>
              ))}
            </section>
          )}

          {/* SKILLS */}
          {(technicalSkills.length > 0 || softSkills.length > 0) && (
            <section className="elegant-section">
              <h2>SKILLS</h2>

              <div className="elegant-skills">
                {[...technicalSkills, ...softSkills].map(
                  (skill, index) => (
                    <span key={index} className="elegant-skill">
                      {skill}
                    </span>
                  )
                )}
              </div>

            </section>
          )}

          {/* PROJECTS */}
          {projects.length > 0 && (
            <section className="elegant-section">
              <h2>PROJECTS</h2>

              {projects.map((item, index) => (
                <div key={index} className="elegant-item">

                  <h3>{item.projectName}</h3>

                  <p className="elegant-subtitle">
                    {item.technologies}
                  </p>

                  <p>{item.description}</p>

                  {item.projectLink && (
                    <p className="elegant-project-link">
                      {item.projectLink}
                    </p>
                  )}

                </div>
              ))}

            </section>
          )}

        </div>
      </div>
    );
  }
  // Template 7 - Executive
  if (templateId === "7") {
    return (
      <div
        className="sample-resume"
        style={{
          width: "210mm",
          minHeight: "297mm",
          margin: "0 auto",
          padding: "0",
          background: "#ffffff",
          boxSizing: "border-box",
        }}
      >
        <div className="executive-resume">

          {/* HEADER */}
          <header className="executive-header">


            <div className="executive-header-content">
              <p className="executive-label">EXECUTIVE PROFILE</p>

              <h1>{personal.fullName || "Your Name"}</h1>

              <h3>{personal.jobTitle || "Your Job Title"}</h3>
            </div>

          </header>

          {/* CONTACT */}
          <div className="executive-contact">
            {personal.email && <span>{personal.email}</span>}
            {personal.phone && <span>{personal.phone}</span>}
            {personal.location && <span>{personal.location}</span>}
          </div>

          {/* PROFILE */}
          {personal.summary && (
            <section className="executive-section">
              <h2>PROFESSIONAL SUMMARY</h2>
              <p>{personal.summary}</p>
            </section>
          )}

          {/* EXPERIENCE */}
          {experience.length > 0 && (
            <section className="executive-section">
              <h2>WORK EXPERIENCE</h2>

              {experience.map((item, index) => (
                <div key={index} className="executive-item">
                  <h3>{item.jobTitle}</h3>

                  <p className="executive-subtitle">
                    {item.company}
                    {item.duration && ` | ${item.duration}`}
                  </p>

                  <p>{item.description}</p>
                </div>
              ))}
            </section>
          )}

          {/* EDUCATION */}
          {education.length > 0 && (
            <section className="executive-section">
              <h2>EDUCATION</h2>

              {education.map((item, index) => (
                <div key={index} className="executive-item">
                  <h3>{item.degree} - {item.department}</h3>
                  <p>{item.college}</p>
                  <p>
                    {item.graduationYear}
                    {item.percentage && ` | ${item.percentage}`}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* SKILLS */}
          {(technicalSkills.length > 0 || softSkills.length > 0) && (
            <section className="executive-section">
              <h2>CORE COMPETENCIES</h2>

              <div className="executive-skills">
                {[...technicalSkills, ...softSkills].map((skill, index) => (
                  <span key={index} className="executive-skill">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* PROJECTS */}
          {projects.length > 0 && (
            <section className="executive-section">
              <h2>KEY PROJECTS</h2>

              {projects.map((item, index) => (
                <div key={index} className="executive-item">
                  <h3>{item.projectName}</h3>

                  <p className="executive-subtitle">
                    {item.technologies}
                  </p>

                  <p>{item.description}</p>

                  {item.projectLink && (
                    <p className="executive-link">
                      {item.projectLink}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}

        </div>
      </div>
    );
  }
  // Template 8 - Modern Blue
  if (templateId === "8") {
    return (
      <div
        className="sample-resume"
        style={{
          width: "210mm",
          minHeight: "297mm",
          margin: "0 auto",
          padding: "0",
          background: "#ffffff",
          boxSizing: "border-box",
        }}
      >
        <div className="modern-blue-resume">

          {/* LEFT SIDEBAR */}
          <aside className="modern-blue-sidebar">
            <h1>{personal.fullName || "Your Name"}</h1>
            <h3>{personal.jobTitle || "Your Job Title"}</h3>

            <div className="modern-blue-side-section">
              <h2>CONTACT</h2>
              {personal.email && <p>{personal.email}</p>}
              {personal.phone && <p>{personal.phone}</p>}
              {personal.location && <p>{personal.location}</p>}
            </div>

            {(technicalSkills.length > 0 || softSkills.length > 0) && (
              <div className="modern-blue-side-section">
                <h2>SKILLS</h2>

                {[...technicalSkills, ...softSkills].map((skill, index) => (
                  <p key={index} className="modern-blue-side-skill">
                    {skill}
                  </p>
                ))}
              </div>
            )}

          </aside>

          {/* RIGHT CONTENT */}
          <main className="modern-blue-main">

            {personal.summary && (
              <section className="modern-blue-section">
                <h2>PROFILE</h2>
                <p>{personal.summary}</p>
              </section>
            )}

            {experience.length > 0 && (
              <section className="modern-blue-section">
                <h2>EXPERIENCE</h2>

                {experience.map((item, index) => (
                  <div key={index} className="modern-blue-item">
                    <h3>{item.jobTitle}</h3>
                    <p className="modern-blue-subtitle">
                      {item.company}
                      {item.duration && ` | ${item.duration}`}
                    </p>
                    <p>{item.description}</p>
                  </div>
                ))}
              </section>
            )}

            {education.length > 0 && (
              <section className="modern-blue-section">
                <h2>EDUCATION</h2>

                {education.map((item, index) => (
                  <div key={index} className="modern-blue-item">
                    <h3>{item.degree} - {item.department}</h3>
                    <p>{item.college}</p>
                    <p>
                      {item.graduationYear}
                      {item.percentage && ` | ${item.percentage}`}
                    </p>
                  </div>
                ))}
              </section>
            )}

            {projects.length > 0 && (
              <section className="modern-blue-section">
                <h2>PROJECTS</h2>

                {projects.map((item, index) => (
                  <div key={index} className="modern-blue-item">
                    <h3>{item.projectName}</h3>
                    <p className="modern-blue-subtitle">
                      {item.technologies}
                    </p>
                    <p>{item.description}</p>

                    {item.projectLink && (
                      <p className="modern-blue-link">
                        {item.projectLink}
                      </p>
                    )}
                  </div>
                ))}
              </section>
            )}

          </main>
        </div>
      </div>
    );
  }
  // Template 9 - Simple Black
  if (templateId === "9") {
    return (
      <div
        className="sample-resume"
        style={{
          width: "210mm",
          minHeight: "297mm",
          margin: "0 auto",
          padding: "0",
          background: "#ffffff",
          boxSizing: "border-box",
        }}
      >
        <div className="simple-black-resume">

          {/* HEADER */}
          <header className="simple-black-header">
            <h1>{personal.fullName || "Your Name"}</h1>
            <h3>{personal.jobTitle || "Your Job Title"}</h3>

            <div className="simple-black-contact">
              {personal.email && <span>{personal.email}</span>}
              {personal.phone && <span>{personal.phone}</span>}
              {personal.location && <span>{personal.location}</span>}
            </div>

          </header>

          {/* PROFILE */}
          {personal.summary && (
            <section className="simple-black-section">
              <h2>PROFILE</h2>
              <p>{personal.summary}</p>
            </section>
          )}

          {/* EXPERIENCE */}
          {experience.length > 0 && (
            <section className="simple-black-section">
              <h2>WORK EXPERIENCE</h2>

              {experience.map((item, index) => (
                <div key={index} className="simple-black-item">
                  <h3>{item.jobTitle}</h3>

                  <p className="simple-black-subtitle">
                    {item.company}
                    {item.duration && ` | ${item.duration}`}
                  </p>

                  <p>{item.description}</p>
                </div>
              ))}
            </section>
          )}

          {/* EDUCATION */}
          {education.length > 0 && (
            <section className="simple-black-section">
              <h2>EDUCATION</h2>

              {education.map((item, index) => (
                <div key={index} className="simple-black-item">
                  <h3>{item.degree} - {item.department}</h3>
                  <p>{item.college}</p>

                  <p>
                    {item.graduationYear}
                    {item.percentage && ` | ${item.percentage}`}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* SKILLS */}
          {(technicalSkills.length > 0 || softSkills.length > 0) && (
            <section className="simple-black-section">
              <h2>SKILLS</h2>

              <div className="simple-black-skills">
                {[...technicalSkills, ...softSkills].map((skill, index) => (
                  <span key={index} className="simple-black-skill">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* PROJECTS */}
          {projects.length > 0 && (
            <section className="simple-black-section">
              <h2>PROJECTS</h2>

              {projects.map((item, index) => (
                <div key={index} className="simple-black-item">
                  <h3>{item.projectName}</h3>

                  <p className="simple-black-subtitle">
                    {item.technologies}
                  </p>

                  <p>{item.description}</p>

                  {item.projectLink && (
                    <p className="simple-black-link">
                      {item.projectLink}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}

        </div>
      </div>
    );
  }
  // Template 10 - Premium
  if (templateId === "10") {
    return (
      <div
        className="sample-resume"
        style={{
          width: "210mm",
          minHeight: "297mm",
          margin: "0 auto",
          padding: "0",
          background: "#ffffff",
          boxSizing: "border-box",
        }}
      >
        <div className="premium-resume">

          {/* HEADER */}
          <header className="premium-header">

          <p className="premium-label">PROFESSIONAL PORTFOLIO</p>

            <h1>{personal.fullName || "Your Name"}</h1>

            <h3>{personal.jobTitle || "Your Job Title"}</h3>

            <div className="premium-contact">
              {personal.email && <span>{personal.email}</span>}
              {personal.phone && <span>{personal.phone}</span>}
              {personal.location && <span>{personal.location}</span>}
            </div>

          </header>

          {/* PROFILE */}
          {personal.summary && (
            <section className="premium-section">
              <h2>ABOUT ME</h2>
              <p>{personal.summary}</p>
            </section>
          )}

          {/* EXPERIENCE */}
          {experience.length > 0 && (
            <section className="premium-section">
              <h2>CAREER EXPERIENCE</h2>

              {experience.map((item, index) => (
                <div key={index} className="premium-item">
                  <h3>{item.jobTitle}</h3>

                  <p className="premium-subtitle">
                    {item.company}
                    {item.duration && ` | ${item.duration}`}
                  </p>

                  <p>{item.description}</p>
                </div>
              ))}
            </section>
          )}

          {/* EDUCATION */}
          {education.length > 0 && (
            <section className="premium-section">
              <h2>EDUCATION</h2>

              {education.map((item, index) => (
                <div key={index} className="premium-item">
                  <h3>{item.degree} - {item.department}</h3>
                  <p>{item.college}</p>

                  <p>
                    {item.graduationYear}
                    {item.percentage && ` | ${item.percentage}`}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* SKILLS */}
          {(technicalSkills.length > 0 || softSkills.length > 0) && (
            <section className="premium-section">
              <h2>EXPERTISE & SKILLS</h2>

              <div className="premium-skills">
                {[...technicalSkills, ...softSkills].map((skill, index) => (
                  <span key={index} className="premium-skill">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* PROJECTS */}
          {projects.length > 0 && (
            <section className="premium-section">
              <h2>FEATURED PROJECTS</h2>

              {projects.map((item, index) => (
                <div key={index} className="premium-item">
                  <h3>{item.projectName}</h3>

                  <p className="premium-subtitle">
                    {item.technologies}
                  </p>

                  <p>{item.description}</p>

                  {item.projectLink && (
                    <p className="premium-link">
                      {item.projectLink}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}

        </div>
      </div>
    );
  }
  return (
    <div>
      <h2>Template {templateId} is not connected yet.</h2>
    </div>
  );
}

export default ResumeTemplate;