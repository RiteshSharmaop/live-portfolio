import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import "./App.css";
import ProjectPage from "./ProjectPage.jsx";
import { PROJECTS } from "./projects.js";

const DATA = {
  socials: [
    { Icon: Github, label: "GitHub", href: "https://github.com/" },
    { Icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/" },
    { Icon: Mail, label: "Email", href: "mailto:ritesh.lnct@gmail.com" },
  ],
  nav: ["About", "Experience", "Education", "Projects", "Skills", "Achievements"],
  experience: [
    {
      date: "Jul – Sep 2025",
      title: "Software Engineer Intern · Netlink Infocomm",
      points: [
        "Designed and built a real-time chat platform with React, Node.js and WebSocket.",
        "Wrote Jest unit tests that reached 90% coverage.",
        "Worked in an Agile team: stand-ups, code reviews and API testing.",
      ],
      tags: ["React", "Node.js", "WebSocket", "Jest"],
    },
  ],
  education: [
    {
      date: "Expected May 2026",
      title: "B.Tech, Computer Science and Engineering (AI & ML) · Lakshmi Narain College of Technology",
      text: "Bhopal, Madhya Pradesh. Coursework focus: Data Structures & Algorithms, Operating Systems, DBMS, System Design, Computer Networks and OOP.",
      tags: ["DSA", "OS", "DBMS", "System Design", "Networks", "OOP"],
    },
  ],
  skills: [
    ["Languages", "C++, Java, Python, JavaScript, TypeScript, Go, HTML, CSS"],
    ["Frameworks", "React.js, Node.js, Express.js, Django, Tailwind CSS"],
    ["Databases", "MongoDB, PostgreSQL, Redis"],
    ["Tools", " Git, GitHub, Kafka, Redis, Docker, Linux, VS Code, Sublime Text, Eraser IO, Postman"],
    ["Concepts", "Data Structures & Algorithms, Operating Systems, Database Management Systems, System Design, Computer Networks, Object-Oriented Programming, Agile Environment"],
  ],
  achievements: [
    { date: "Codeforces", title: "Specialist (noob1204)", text: "Global ranks of 842, 859 and 933 in contests." },
    { date: "CodeChef", title: "3★ (riteshnub)", text: "Global ranks of 119, 138 and 454, and India ranks of 104 and 111." },
    { date: "Hackathon", title: "6th place · GeeksforGeeks Vultr Hackathon" },
    { date: "Coding club", title: "#6 · CodeBeta by Techvilla (LNCT Coding Club)" },
    { date: "Practice", title: "1000+ problems solved", text: "Across CodeChef, Codeforces, LeetCode and CSES." },
  ],
};

function Tags({ tags }) {
  return (
    <ul className="chips">
      {tags.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Item({ date, title, href, text, points, tags, hoverColorOnly = false }) {
  return (
    <div className={hoverColorOnly ? "item item--hover-color-only" : "item"}>
      <div className="date">{date}</div>
      <div>
        <h3>
          {href ? (
            <a href={href}>
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        {text && <p>{text}</p>}
        {points && (
          <ul className="pts">
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}
        {tags && <Tags tags={tags} />}
      </div>
    </div>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id}>
      <h2 className="title">{title}</h2>
      {children}
    </section>
  );
}

const PAGE_SIZE = 2;
// kept outside the component so the list stays expanded after visiting a project
let savedCount = PAGE_SIZE;

function Home() {
  const [shown, setShown] = useState(savedCount);
  const loadMore = () => {
    savedCount = shown + PAGE_SIZE;
    setShown(savedCount);
  };
  const showLess = () => {
    savedCount = PAGE_SIZE;
    setShown(PAGE_SIZE);
    document.getElementById("projects").scrollIntoView();
  };
  const [active, setActive] = useState("about");

  useEffect(() => {
    const root = document.documentElement;
    const onMove = (e) => {
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", onMove);

    // coming back from a project page: jump to the requested section
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    document.querySelectorAll("section").forEach((s) => io.observe(s));

    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <div className="wrap">
        <header>
        <div>
          <h1>Ritesh Sharma</h1>
          <h2 className="role">Software Engineer</h2>
          <p className="tag">
           {/* I build things for the web, solve problems with code, and turn crazy ideas into real-world projects. From full-stack development to exploring AI/ML and blockchain, I'm always learning, building, and breaking things (sometimes intentionally). 🚀
        */}
        <b>Turning ☕ into Code and Ideas into Reality.</b>
       <br/> 
Developer by choice, debugger by force, procrastinator by talent. I build projects, explore new technologies, clutch rounds in Valorant, and occasionally bring my imagination to life in Blender. 🎮🎨
          </p>
          <nav aria-label="Sections">
            <ul>
              {DATA.nav.map((n) => {
                const id = n.toLowerCase();
                return (
                  <li key={n}>
                    <a href={`#${id}`} className={active === id ? "on" : ""}>
                      {n}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href="https://drive.google.com/file/d/1AUU3muUcfsQmsW3cXllwWfVeR3jO0WD4/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Resume"
                >
                  Resume
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <ul className="social">
          {DATA.socials.map(({ Icon, label, href }) => (
            <li key={label}>
              <a href={href} aria-label={label} title={label} target={label === "Email" ? undefined : "_blank"} rel="noopener noreferrer">
                <Icon size={24} />
              </a>
            </li>
          ))}
        </ul>
        </header>

        <main>
        <Section id="about" title="About">
          <p>
            I'm a Computer Science (AI &amp; ML) graduate from <b className="k">Lakshmi Narain College of Technology, Bhopal</b>,
            passionate about software engineering, problem-solving, and building things that go beyond the ordinary.
          </p>
          <p>
            I enjoy working on systems where performance, reliability, and scalability matter. From full-stack applications
            and real-time communication to exploring AI/ML, blockchain, and low-level systems, I love understanding how things
            work under the hood.
          </p>
          <p>
            I've built projects ranging from web applications and multi-user development tools to experimenting with backend
            technologies. I also practise competitive programming and enjoy tackling challenging DSA problems.
          </p>
        </Section>

        <Section id="experience" title="Experience">
          {DATA.experience.map((x) => <Item key={x.title} {...x} />)}
        </Section>

        <Section id="education" title="Education">
          {DATA.education.map((x) => <Item key={x.title} {...x} />)}
        </Section>

        <Section id="projects" title="Projects">
          {PROJECTS.slice(0, shown).map(({ slug, date, title, text, tags }) => (
            <Item key={slug} date={date} title={title} text={text} tags={tags} href={`#/project/${slug}`} />
          ))}
          {PROJECTS.length > PAGE_SIZE && (
            <div className="load-more">
              {shown < PROJECTS.length ? (
                <button type="button" onClick={loadMore}>Load more</button>
              ) : (
                <button type="button" onClick={showLess}>Show less</button>
              )}
            </div>
          )}
        </Section>

        <Section id="skills" title="Skills">
          <div className="skills">
            {DATA.skills.map(([k, v]) => (
              <div key={k}>
                <strong>{k}</strong>
                {v}
              </div>
            ))}
          </div>
        </Section>

        <Section id="achievements" title="Achievements">
          {DATA.achievements.map((x) => <Item key={x.title} {...x} hoverColorOnly />)}
        </Section>

       
  
      <footer>
        Crafted with <span className="heart">♡</span> in India by a psycho lazy
        developer who went AFK in Valorant but never AFK in procrastination.
        <br />
        Left mid-match because CSS bugs were easier to kill than his opponents
        (until one div refused to center itself). 🇮🇳💀
        <br />
        Get in touch at{" "}
        <a href="mailto:ritesh.lnct@gmail.com" className="mail">
          ritesh.lnct@gmail.com
        </a>.
      </footer>

        </main>
      </div>
    </>
  );
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const project = PROJECTS.find((p) => hash === `#/project/${p.slug}`);

  return (
    <>
      <div className="site-notice" role="status">
        <div className="site-notice__track" aria-hidden="true">
          {[0, 1].map((sequence) => (
            <div className="site-notice__sequence" key={sequence}>
              {[0, 1, 2, 3].map((message) => (
                <p className="site-notice__message" key={message}>
                  site is not working because of lazy programmer
                  <span aria-hidden="true"> · </span>
                </p>
              ))}
            </div>
          ))}
        </div>
        <span className="sr-only">site is not working because of lazy programmer</span>
      </div>
      {project ? <ProjectPage key={project.slug} project={project} /> : <Home />}
    </>
  );
}