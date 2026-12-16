import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";

const experience = [
  {
    dates: "June 2026 – Present",
    company: "Invobyte",
    role: "Associate Software Engineer (Backend, .NET)",
    points: [
      "Configured and delivered a complete backend system using ASP.NET Core and .NET, including scalable RESTful APIs, business logic, and third-party API integrations.",
      "Introduced Role-Based (RBAC) and Attribute-Based (ABAC) access control to enforce fine-grained permissions across users, roles, and resources.",
      "Set up configurable workflows to automate multi-step business processes, approvals, and application state transitions.",
      "Modeled and queried data with Entity Framework Core and SQL databases, ensuring secure and reliable data access.",
    ],
  },
  {
    dates: "October 2025 – April 2026",
    company: "IntelliWork",
    role: "Software Engineer (.NET Development)",
    points: [
      "Built and maintained backend services and RESTful APIs in ASP.NET Core for industry-level client projects.",
      "Delivered API integrations and business-logic modules in close collaboration with cross-functional teams.",
      "Enhanced existing features and contributed to code reviews and team delivery cycles.",
    ],
  },
  {
    dates: "April 2025 – November 2025",
    company: "KICS, UET Lahore",
    role: "AI Intern",
    points: [
      "Built a multi-layer neural network from scratch in NumPy for object recognition tasks.",
      "Designed and implemented an AI chatbot that answers student academic and administrative queries.",
    ],
  },
];

const projects = [
  {
    name: "UET Admission Portal",
    href: "https://apply.uet.edu.pk",
    host: "apply.uet.edu.pk",
    stack: "ASP.NET Core · Razor Pages · SQL Server",
    points: [
      "Developed and deployed the official university admission portal, used by thousands of applicants.",
      "Implemented application submission, merit list generation, and candidate verification modules.",
    ],
  },
  {
    name: "Education Guardian",
    href: "https://educationguardian.app",
    host: "educationguardian.app",
    stack: "Next.js · ASP.NET Core Web API · Entity Framework",
    points: [
      "Built an e-learning platform with quizzes, virtual labs, progress tracking, and OCR-based question generation.",
      "Added a personalized Virtual Lab Assistant for guided practical learning.",
      "Secured the platform with OpenIddict authentication and Entity Framework for safe data handling.",
    ],
  },
  {
    name: "Sehat Online",
    href: "https://sehat-online-frontend.vercel.app",
    host: "sehat-online-frontend.vercel.app",
    stack: "Next.js · ASP.NET Core Web API",
    points: [
      "Developed a healthcare platform enabling doctor–patient interaction and remote consultations.",
      "Integrated an AI chatbot for symptom analysis and guidance.",
      "Implemented JWT authentication and session validation to protect user data.",
    ],
  },
];

const skills = [
  { label: "Languages", items: ["C#", "C++", "C", "Python", "JavaScript", "HTML", "CSS"] },
  {
    label: "Backend and APIs",
    items: [
      "ASP.NET Core",
      "Web API",
      "MVC",
      "Razor Pages",
      "RESTful APIs",
      "Entity Framework Core",
      "OpenIddict",
      "JWT Authentication",
    ],
  },
  { label: "Frontend", items: ["Next.js", "JavaScript", "HTML", "CSS"] },
  { label: "Databases and cloud", items: ["Microsoft SQL Server", "Microsoft Azure"] },
  {
    label: "AI and data",
    items: ["Neural Networks", "Chatbots", "OCR", "NumPy", "Pandas", "OpenCV", "Matplotlib"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "Visual Studio 2022", "VS Code", "Power BI", "Unity"],
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <SiteHeader />
      <main id="top">
        <section className="hero" aria-labelledby="hero-name">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="kicker">Software Engineer · .NET &amp; ASP.NET Core</p>
              <h1 id="hero-name">Noor Ul Huda</h1>
              <p className="hero-summary">
                Backend engineer building secure, scalable RESTful APIs and web
                applications with ASP.NET Core, Entity Framework Core, and SQL
                Server.
              </p>
              <div className="hero-actions">
                <a className="btn btn-solid" href="#projects">
                  View projects
                </a>
                <a className="btn btn-line" href="#contact">
                  Contact
                </a>
              </div>
            </div>
            <aside className="spec-panel" aria-label="Profile notes">
              <p className="spec-label">Current work</p>
              <p className="spec-value">Associate Software Engineer, Invobyte</p>
              <p className="spec-label">Focus</p>
              <p className="spec-value">Backend systems in ASP.NET Core and .NET</p>
              <p className="spec-label">Education</p>
              <p className="spec-value">B.S. Computer Science, UET Lahore</p>
              <p className="spec-label">Shipped</p>
              <p className="spec-value">UET Admission Portal, used by thousands of applicants</p>
            </aside>
          </div>
        </section>

        <section id="about" className="band">
          <Reveal>
            <div className="wrap about-grid">
              <h2>About</h2>
              <p>
                Computer Science graduate and backend engineer with hands-on
                experience building secure, scalable RESTful APIs and web
                applications using ASP.NET Core, Entity Framework Core, and SQL
                Server. Has shipped production systems, including UET’s official
                admission portal, and has integrated AI features such as chatbots
                and OCR into real products.
              </p>
            </div>
          </Reveal>
        </section>

        <section id="experience" className="band band-tint">
          <Reveal>
            <div className="wrap">
              <div className="band-head">
                <h2>Experience</h2>
                <p>Three roles across backend delivery and applied AI.</p>
              </div>
              <ol className="role-list">
                {experience.map((job) => (
                  <li key={job.company}>
                    <p className="role-dates">{job.dates}</p>
                    <div>
                      <h3>{job.company}</h3>
                      <p className="role-title">{job.role}</p>
                      <ul>
                        {job.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </section>

        <section id="projects" className="band">
          <Reveal>
            <div className="wrap">
              <div className="band-head">
                <h2>Projects</h2>
                <p>Production and product work with live deployments.</p>
              </div>
              <div className="project-stack">
                {projects.map((project, index) => (
                  <article className="project-panel" key={project.name}>
                    <div className="project-index">{String(index + 1).padStart(2, "0")}</div>
                    <div className="project-body">
                      <p className="project-stack-line">{project.stack}</p>
                      <h3>{project.name}</h3>
                      <ul>
                        {project.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                      <a
                        className="project-live"
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open {project.host}
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section id="skills" className="band band-tint">
          <Reveal>
            <div className="wrap">
              <div className="band-head">
                <h2>Skills</h2>
                <p>Languages, backend, data, and tools.</p>
              </div>
              <dl className="skill-groups">
                {skills.map((group) => (
                  <div key={group.label}>
                    <dt>{group.label}</dt>
                    <dd>
                      {group.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </section>

        <section id="education" className="band">
          <Reveal>
            <div className="wrap education-row">
              <h2>Education</h2>
              <div>
                <p className="role-dates">2022 – 2026</p>
                <h3>University of Engineering and Technology, Lahore</h3>
                <p>Bachelor of Science in Computer Science</p>
                <p className="gpa">CGPA 3.40</p>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="contact" className="contact-band">
          <Reveal>
            <div className="wrap contact-row">
              <div>
                <h2>Contact</h2>
                <p>Available for backend and .NET engineering work.</p>
              </div>
              <div className="contact-details">
                <a className="contact-phone" href="tel:+923134464451">
                  +92-313-4464451
                </a>
                <a href="mailto:nh958829@gmail.com">nh958829@gmail.com</a>
                <a
                  href="https://www.linkedin.com/in/noorulhuda26"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/noorulhuda789"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="site-footer">
        <div className="wrap footer-row">
          <p>Noor Ul Huda</p>
          <p>Software Engineer · .NET &amp; ASP.NET Core</p>
        </div>
      </footer>
    </>
  );
}
