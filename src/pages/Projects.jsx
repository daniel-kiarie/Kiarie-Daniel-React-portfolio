import carhubImg from "../assets/image/carhub.png"; 
import netflixImg from "../assets/image/netflix.webp";

const projectsData = [
  {
    title: "CarHub - Full Stack Marketplace",
    problem:
      "Car buyers often struggle with cluttered interfaces and slow filtering when searching for specific vehicle specs.",
    solution:
      "Built a streamlined MERN application with server-side filtering, high-speed image loading, and a clean UI to make car discovery effortless.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Tailwind"],
    image: carhubImg,
    live: "https://carhub-ten-orpin.vercel.app/",
    github: "https://github.com/daniel-kiarie/car-showcase",
  },
  {
    title: "Netflix Clone UI",
    problem:
      "Creating a high-performance video catalogue that handles horizontal scrolling and dynamic data without layout shifts.",
    solution:
      "Developed a responsive frontend using React state management and custom CSS animations to mimic the native Netflix user experience.",
    tech: ["React", "CSS3", "JavaScript", "Vite"],
    image: netflixImg,
    live: "https://netflix-landing-page-jade.vercel.app/",
    github: "https://github.com/daniel-kiarie",
  },
];

const Projects = () => {
  return (
    <main className="projects-page">
      <section className="projects section__inner">
        <p className="section__label">Portfolio</p>
        <h2 className="section__heading">Proof of Work</h2>

        <div className="projects__detailed-grid">
          {projectsData.map((project, index) => (
            <article key={index} className="project-detail-card">
              <div className="project-detail__image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="project-detail__content">
                <h3 className="project-detail__title">{project.title}</h3>

                <div className="project-detail__info">
                  <h4>The Problem</h4>
                  <p>{project.problem}</p>
                </div>

                <div className="project-detail__info">
                  <h4>The Solution</h4>
                  <p>{project.solution}</p>
                </div>

                <div className="project-detail__tech">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-detail__links">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    Live Demo ↗
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--outline btn--sm"
                  >
                    Source Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Projects;
