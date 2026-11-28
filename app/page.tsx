
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import ArrowIcon from "@/components/ArrowIcon";
import CopyEmail from "@/components/CopyEmail";

const EMAIL = "mdmamun769158@gmail.com";
const GITHUB = "https://github.com/mamun8280";
const LINKEDIN = "https://www.linkedin.com/in/ma-mun-55188432b";

const skillGroups = [
  {
    title: "Frontend Development",
    note: "Building responsive and user-friendly interfaces",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
    ],
  },
  {
    title: "Backend & Database",
    note: "Developing server-side applications and managing data",
    skills: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "Mobile & Programming",
    note: "Exploring mobile development and programming fundamentals",
    skills: ["React Native", "Python (Basic)"],
  },
  {
    title: "Networking & Tools",
    note: "Technical foundations and development tools",
    skills: ["CCNA", "MikroTik", "Git", "GitHub", "Digital Marketing"],
  },
];

const timeline = [
  {
    date: "2024–2025",
    title: "Guest Teacher",
    place: "Sirajganj Government Polytechnic Institute",
    text: "Taught subjects assigned by the Computer Department, including ICT, Programming, Networking, and other computer-related subjects. Helped students understand technical concepts through classroom instruction.",
    current: false,
  },
  {
    date: "2024–Present",
    title: "BSc in Computer Science & Engineering",
    place: "Sonargaon University",
    text: "Currently pursuing a Bachelor of Science degree in Computer Science and Engineering.",
    current: true,
  },
  {
    date: "Ongoing",
    title: "Programming Practice",
    place: "Programming Hero",
    text: "Solved 60 programming problems while building consistency in logical thinking and problem-solving.",
    current: true,
  },
];

export default function HomePage() {
  return (
    <main id="main">
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="status">
              <span className="status-dot" />
              Open to learning and opportunities
            </p>

            <p className="hero-hello">Hello, I&rsquo;m</p>

            <h1 className="hero-name">Mamun</h1>

            <p className="hero-role">
              Junior Full Stack Developer
            </p>

            <p className="hero-desc">
              I build responsive, user-friendly web applications and enjoy
              turning ideas into useful digital experiences. I&rsquo;m
              currently pursuing a BSc in CSE and continuously growing my
              frontend and backend development skills.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore My Projects
                <span aria-hidden="true"> ↗</span>
              </a>

              <a
                className="button button-outline"
                href="/Mamun_Resume.pdf"
                target="_blank"
                rel="noreferrer noopener"
              >
                View My Resume
                <span aria-hidden="true"> ↗</span>
              </a>
            </div>

            <ul className="hero-socials" aria-label="Social links">
              <li>
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`}>Email ↗</a>
              </li>
            </ul>
          </div>

          <div className="hero-visual">
            <div className="portrait-wrap">
              <div className="portrait">
                <Image
                  src="/profile.jpg"
                  alt="Mamun - Junior Full Stack Developer"
                  fill
                  priority
                  sizes="(max-width: 900px) 80vw, 420px"
                />
              </div>

              <div className="portrait-note">
                <span>Currently studying</span>
                <strong>CSE at Sonargaon University</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <dl className="hero-facts">
            <div className="fact">
              <dt>Based in</dt>
              <dd>Tangail, Bangladesh</dd>
            </div>

            <div className="fact">
              <dt>Problem Solving</dt>
              <dd>60+ Problems Solved</dd>
            </div>

            <div className="fact">
              <dt>Featured Work</dt>
              <dd>{projects.length} Projects</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* About Section */}
      <section className="section section-white" id="about">
        <div className="container split">
          <div className="split-head">
            <h2>A Little About My Journey</h2>
            <p className="section-note">
              Curious about technology, driven by problem-solving, and always
              ready to learn something new.
            </p>
          </div>

          <div className="about-body">
            <p className="about-lead">
              I&rsquo;m an aspiring Full Stack Developer and a CSE student at
              Sonargaon University.
            </p>

            <p>
              I started my programming journey through Programming Hero,
              where I discovered my interest in web development and
              problem-solving. I enjoy building responsive, user-friendly
              applications and learning how frontend and backend systems work
              together.
            </p>

            <p>
              Outside programming, I enjoy travelling, exploring new places,
              and learning about emerging technologies. My goal is to become
              a skilled Full Stack Developer, build software that solves
              real-world problems, and keep improving my skills.
            </p>

            <ul className="pill-list">
              <li>Problem Solving</li>
              <li>Curiosity</li>
              <li>Continuous Learning</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section section-dark" id="skills">
        <div className="container split">
          <div className="split-head">
            <h2>Skills & Technologies</h2>
            <p className="section-note">
              A growing set of tools and technologies I use while learning
              and building projects.
            </p>
          </div>

          <ul className="skill-groups">
            {skillGroups.map((group) => (
              <li className="skill-group" key={group.title}>
                <h3>{group.title}</h3>

                <p>{group.note}</p>

                <ul className="chip-list">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Experience Section */}
      <section className="section" id="experience">
        <div className="container split">
          <div className="split-head">
            <h2>Experience & Learning</h2>
            <p className="section-note">
              Teaching, studying, and practising: where my skills come from.
            </p>
          </div>

          <ol className="timeline">
            {timeline.map((item) => (
              <li
                className={`timeline-item ${
                  item.current ? "is-current" : ""
                }`}
                key={item.title}
              >
                <p className="timeline-date">{item.date}</p>

                <h3>{item.title}</h3>

                <p className="timeline-place">{item.place}</p>

                <p className="timeline-text">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section section-white" id="projects">
        <div className="container">
          <div className="section-head">
            <h2>Featured Projects</h2>
            <p className="section-note">
              A few projects where I practised building useful, full-stack
              web experiences.
            </p>
          </div>

          <ul className="work-list">
            {projects.map((project) => (
              <li className="work-row" key={project.slug}>
                <div className="work-thumb">
                  <Image
                    src={project.image}
                    alt={`${project.name} project preview`}
                    width={900}
                    height={600}
                    sizes="(max-width: 720px) 100vw, 260px"
                  />
                </div>

                <div className="work-body">
                  <p className="work-category">{project.category}</p>

                  <h3 className="work-title">
                    <Link href={`/projects/${project.slug}`}>
                      {project.name}
                    </Link>
                  </h3>

                  <p className="work-desc">
                    {project.shortDescription}
                  </p>

                  <p className="work-stack">
                    {project.stack.slice(0, 5).join(", ")}
                  </p>
                </div>

                <div className="work-side">
                  <span className="work-arrow" aria-hidden="true">
                    <ArrowIcon size={22} />
                  </span>

                  <a
                    className="work-live"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Live Website ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section section-cobalt" id="contact">
        <div className="container">
          <h2 className="contact-title">
            Let&rsquo;s Build Something Together
          </h2>

          <div className="contact-grid">
            <div>
              <p className="contact-intro">
                I&rsquo;m always interested in learning, collaborating, and
                discussing new ideas. Feel free to reach out.
              </p>

              <CopyEmail email={EMAIL} />
            </div>

            <dl className="contact-list">
              <div className="contact-row">
                <dt>Phone</dt>
                <dd>
                  <a href="tel:+8801316088280">
                    +880 1316-088280
                  </a>
                </dd>
              </div>

              <div className="contact-row">
                <dt>Location</dt>
                <dd>Tangail, Bangladesh</dd>
              </div>

              <div className="contact-row">
                <dt>GitHub</dt>
                <dd>
                  <a
                    href={GITHUB}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    mamun8280 ↗
                  </a>
                </dd>
              </div>

              <div className="contact-row">
                <dt>LinkedIn</dt>
                <dd>
                  <a
                    href={LINKEDIN}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Mamun ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
