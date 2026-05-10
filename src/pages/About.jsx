import kiarieImg from "../assets/image/kiarie.jpg";

const About = () => {
  return (
    <>
      {/* ── 1. INTRO — image left, bio right ───────────────────────── */}
      <div className="about-intro">
        {/* Left: photo */}
        <div className="hero__image">
          <div className="hero__img-frame">
            <img src={kiarieImg} alt="Kiarie Daniel" />
          </div>
          <div className="hero__img-dot hero__img-dot--1" />
          <div className="hero__img-dot hero__img-dot--2" />
        </div>

        {/* Right: text */}
        <div className="about-intro__text">
          <span className="about-intro__label">About me</span>

          <h2 className="about-intro__heading">
            MERN Stack Developer Crafting High Performance Web Solutions.
          </h2>

          <p className="hero--section-description">
            I am a MERN Stack Developer dedicated to developing high-speed,
            data-driven applications. I specialize in creating modular React
            components, optimizing RESTful APIs, and ensuring efficient data
            flow across the entire stack.
          </p>

          <p className="hero--section-description">
            My approach combines clean, maintainable code with a focus on
            asynchronous programming and modern web performance standards.
            Passionate about leveraging the latest technologies to solve complex
            problems and deliver seamless user experiences.
          </p>

          <p className="hero--section-description">
            With a strong foundation in JavaScript and a commitment to exploring
            the intersection of Web Development and Artificial Intelligence
            performance and scalability, I’m eager to I’m eager to collaborate
            with forward-thinking teams to push the boundaries of what's
            possible in the modern digital landscape.
          </p>
        </div>
      </div>

      {/* ── 2. SKILLS ──────────────────────────────────────────────── */}
      <section className="about" style={{ padding: "5rem 0" }}>
        <div className="section__inner">
          <p className="section__label">Technical Arsenal</p>
          <h2 className="section__heading">Skills &amp; Tools</h2>

          <div className="about__grid" style={{ alignItems: "start" }}>
            <div className="skill-group">
              <h3 className="skill-group__title">Languages</h3>
              <div className="skill-group__tags">
                <span className="skill__pill">JavaScript</span>
                <span className="skill__pill">HTML &amp; CSS</span>
              </div>
            </div>

            <div className="skill-group">
              <h3 className="skill-group__title">Frameworks &amp; Libraries</h3>
              <div className="skill-group__tags">
                <span className="skill__pill">React.js</span>
                <span className="skill__pill">Node.js</span>
                <span className="skill__pill">Express.js</span>
                <span className="skill__pill">Tailwind CSS</span>
              </div>
            </div>

            <div className="skill-group">
              <h3 className="skill-group__title">Tools &amp; Databases</h3>
              <div className="skill-group__tags">
                <span className="skill__pill">MongoDB</span>
                <span className="skill__pill">Git &amp; GitHub</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. LEARNING JOURNEY ────────────────────────────────────── */}
      <section
        className="projects"
        style={{ background: "var(--navy)", color: "var(--white)" }}
      >
        <div className="section__inner">
          <p className="section__label" style={{ color: "var(--amber)" }}>
            Path
          </p>
          <h2 className="section__heading" style={{ color: "var(--white)" }}>
            Learning Journey
          </h2>

          <div className="timeline">
            <div className="timeline__item">
              <span className="timeline__date">January 2026 — April 2026</span>
              <h3 className="timeline__title">
                MERN Stack Development — Inceptor Institute of Technology
              </h3>
              <p className="timeline__desc">
                Engaged in rigorous, project-centered learning where I
                collaborated with mentors to develop full-stack solutions.
                Through this practical curriculum, I successfully implemented
                complex functionalities, such as secure JWT auth and M-PESA
                payment gateways, within live project environments.
              </p>
            </div>
          </div>

          <div style={{ marginTop: "4rem", textAlign: "center" }}>
            <a
              href="https://drive.google.com/file/d/1PJkfLRUk1nmZz7qYk-tZZlPZdmk0K091/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary"
              style={{ padding: "1rem 3rem", fontSize: "1.1rem" }}
            >
              Download Full Resume (PDF)
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
