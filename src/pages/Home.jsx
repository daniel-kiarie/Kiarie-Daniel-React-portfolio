import { Link } from "react-router-dom";
import kiarieImg from "../assets/image/full.jpg";
import Card from "../components/Card";

const Home = () => {
  const topSkills = [
    "MongoDB",
    "Express.js",
    "React",
    "Node.js",
    "Tailwind CSS",
  ];

  return (
    <div className="home-container">
      {/* ── 1. HERO — side by side ─────────────────────────────────── */}
      <div className="hero-wrapper">
        <section className="hero">
          {/* Left: text */}
          <div className="hero__text">
            <span className="hero__tag">Available for hire</span>

           <div>
             <h1 className="hero__heading">
               Full Stack Developer 
            </h1>

            <p className="hero__sub">
              I specialize in the MERN stack development, turning complex problems into
              elegant, high-performance digital solutions.
            </p>
           </div>

            <div className="hero__cta">
              <Link to="/projects" className="btn btn--primary">
                View Projects
              </Link>
              <Link to="/contact" className="btn btn--outline">
                Hire Me
              </Link>
              <a
                href="https://drive.google.com/file/d/1PJkfLRUk1nmZz7qYk-tZZlPZdmk0K091/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className="btn btn--resume"
              >
                ↓ Resume
              </a>
            </div>
          </div>

          {/* Right: image */}
          <div className="hero__image">
            <div className="hero__img-frame">
              <img src={kiarieImg} alt="Kiarie Daniel" />
            </div>
            <div className="hero__img-dot hero__img-dot--1" />
            <div className="hero__img-dot hero__img-dot--2" />
          </div>
        </section>
      </div>

      {/* ── 2. SKILLS OVERVIEW ─────────────────────────────────────── */}
      <section className="about" style={{ paddingBottom: "2rem" }}>
        <div className="section__inner">
          <p className="section__label">Expertise</p>
          <h2 className="section__heading">Core Tech Stack</h2>
          <div className="skills__grid">
            {topSkills.map((skill) => (
              <span key={skill} className="skill__pill">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. FEATURED PROJECTS ───────────────────────────────────── */}
      <section className="projects">
        <div className="section__inner">
          <p className="section__label">Portfolio</p>
          <h2 className="section__heading">Featured Work</h2>

          <div className="projects__grid">
            <Card
              title="CarHub"
              description="A full-stack car marketplace with advanced filtering."
              tech={["MERN", "Tailwind"]}
              isLive={true}
            />
            <Card
              title="Netflix UI"
              description="High-performance movie catalogue with dynamic scrolling."
              tech={["React", "CSS"]}
              isLive={false}
            />
          </div>

          <div style={{ marginTop: "2rem", textAlign: "center" }}>
            <Link to="/projects" className="contact__link">
              View All Projects →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
