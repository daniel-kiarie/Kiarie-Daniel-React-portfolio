import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

/* Inline SVG icons */
const EmailIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

// Added WhatsApp Icon
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Contact = () => {
  const formRef = useRef();
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    const SERVICE_ID = "service_ircxm0f";
    const TEMPLATE_ID = "template_dh2vm64";
    const PUBLIC_KEY = "-Rv7VsVanBXcfp5Bc";

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY).then(
      () => {
        alert("Thank you! Your message has been sent to Daniel.");
        setIsSending(false);
        setFormData({ name: "", email: "", message: "" });
      },
      (error) => {
        console.error("FAILED...", error.text);
        alert("Something went wrong. Please try contacting me directly.");
        setIsSending(false);
      },
    );
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="contact-page">
      <section className="section__inner">
        <p className="section__label">Get in touch</p>
        <h2 className="section__heading">Let's build something together.</h2>

        <div className="contact-grid">
          {/* 1. CONTACT INFO */}
          <div className="contact-info">
            <h3 className="contact-info__title">Contact Information</h3>
            <p className="contact-info__desc">
              I'm currently available for freelance work and junior developer
              roles. Reach out and I'll get back to you within 24 hours.
            </p>

            <div className="contact-details">
              {/* Email Item */}
              <div className="contact-item">
                <div className="contact-item__icon">
                  <EmailIcon />
                </div>
                <div>
                  <span className="contact-item__label">Email</span>
                  <a
                    href="mailto:danielkiarie61@gmail.com"
                    className="contact-item__link"
                  >
                    danielkiarie61@gmail.com
                  </a>
                </div>
              </div>

              {/* WhatsApp Item - NEW */}
              <div className="contact-item">
                <div
                  className="contact-item__icon"
                  style={{ color: "#25D366" }}
                >
                  <WhatsAppIcon />
                </div>
                <div>
                  <span className="contact-item__label">WhatsApp</span>
                  <a
                    href="https://wa.me/254796147140"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-item__link"
                  >
                    +254 796 147 140
                  </a>
                </div>
              </div>

              <div
                className="contact-item"
                style={{ flexDirection: "column", alignItems: "flex-start" }}
              >
                <span className="contact-item__label">Connect with me</span>
                <div className="contact-socials-list">
                  <a
                    href="https://linkedin.com/in/kiarie-daniel-2a2213230"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-social-link contact-social-link--linkedin"
                  >
                    <LinkedInIcon /> LinkedIn
                  </a>
                  <a
                    href="https://github.com/daniel-kiarie"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-social-link contact-social-link--github"
                  >
                    <GitHubIcon /> GitHub
                  </a>
                  <a
                    href="https://x.com/am_Kiarie"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-social-link contact-social-link--x"
                  >
                    <XIcon /> X / Twitter
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 2. CONTACT FORM */}
          <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
            <h3 className="contact-form__title">Send a Message</h3>

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn btn--primary"
              style={{ width: "100%" }}
              disabled={isSending}
            >
              {isSending ? "Sending..." : "Send Message →"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Contact;
