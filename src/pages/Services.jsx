import { Link } from "react-router-dom";

const servicesData = [
  {
    title: "Full-Stack Web Development",
    description:
      "Building complete, scalable web applications from the ground up. I handle everything from database schema design to responsive frontend implementation.",
    tools: ["React", "Node.js", "Express", "MongoDB"],
    icon: "🌐",
  },
  {
    title: "Frontend UI/UX Implementation",
    description:
      "Converting design mockups into high-performance, responsive interfaces. I focus on accessibility, speed, and seamless animations.",
    tools: ["React", "Tailwind CSS", "Vite"],
    icon: "✨",
  },
  {
    title: "API Development & Integration",
    description:
      "Designing secure RESTful APIs and integrating third-party services like M-Pesa, Google Auth, or Stripe into your existing ecosystem.",
    tools: ["Node.js", "Express", "JWT"],
    icon: "🔌",
  },
  {
    title: "Database Management",
    description:
      "Structuring efficient NoSQL databases for optimal data retrieval and security, ensuring your application stays fast as it grows.",
    tools: ["MongoDB", "Mongoose"],
    icon: "💾",
  },
];

const Services = () => {
  return (
    <main className="services-page">
      <section className="section__inner">
        <p className="section__label">What I Offer</p>
        <h2 className="section__heading">Specialized Services</h2>

        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-card__icon">{service.icon}</div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.description}</p>

              <div className="service-card__tools">
                <p className="tools-label">Technologies:</p>
                <div className="project-card__tech">
                  {service.tools.map((tool) => (
                    <span key={tool} className="tech-tag">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CALL TO ACTION SECTION */}
        <div className="services-cta">
          <h2 className="section__heading">Have a project in mind?</h2>
          <p>
            Whether you're looking to hire a junior developer or need a
            freelance solution, let's build something great together.
          </p>
          <div
            className="hero__cta"
            style={{ justifyContent: "center", marginTop: "2rem" }}
          >
            <Link to="/contact" className="btn btn--primary">
              Hire Me
            </Link>
            <Link
              to="/contact"
              className="btn btn--outline"
              style={{ color: "var(white)", borderColor: "var(--navy)" }}
            >
              Let's Work Together
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
