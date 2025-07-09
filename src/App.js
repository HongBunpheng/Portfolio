import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import ProjectsSection from "./components/ProjectsSection";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      aboutRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 80%",
          end: "top 40%",
          scrub: true,
        },
      }
    );

    gsap.fromTo(
      projectsRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: projectsRef.current,
          start: "top 80%",
          end: "top 40%",
          scrub: true,
        },
      }
    );

    gsap.fromTo(
      contactRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 80%",
          end: "top 40%",
          scrub: true,
        },
      }
    );
  }, []);

  gsap.fromTo(
    contactRef.current,
    { y: 100, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: contactRef.current,
        start: "top 80%",
        end: "top 40%",
        scrub: true,
      },
    }
  );

  return (
    <div>
      {/* Header */}
      <header className="hero-section text-white d-flex flex-column justify-content-center align-items-center text-center position-relative">
        <div className="top-info-bar px-4 py-2 d-flex justify-content-between align-items-center position-absolute top-0 start-50 translate-middle-x mt-3">
          <div className="d-flex align-items-center">
            <strong>HONG BUNPHENG's PORTFOLIO</strong>
          </div>
        </div>

        <div className="marquee-container">
          <div className="marquee-wrapper">
            <div className="marquee-track">
              {Array(8)
                .fill("HONG BUNPHENG")
                .map((text, idx) => (
                  <span key={idx} className="marquee-text">
                    {text}
                  </span>
                ))}
            </div>
          </div>

          <div className="marquee-wrapper">
            <div className="marquee-track reverse">
              {Array(8)
                .fill("HONG BUNPHENG")
                .map((text, idx) => (
                  <span key={idx} className="marquee-text">
                    {text}
                  </span>
                ))}
            </div>
          </div>
        </div>

        <span
          className="btn btn-outline-light position-absolute"
          style={{ bottom: "35px", left: "20px" }}
        >
          ↓ Scroll
        </span>

        <a
          href="#contact"
          className="btn btn-outline-light position-absolute"
          style={{ bottom: "35px", right: "20px" }}
        >
          CONTACT
        </a>
      </header>

      {/* About Section */}
      <section id="about" className="about-section text-white" ref={aboutRef}>
        <div className="container">
          <div className="row align-items-start">
            <div className="col-md-3">
              <h1 className="display-3 fw-bold mb-5">About</h1>
            </div>
            <div className="col-md-9">
              <p className="about-lead">
                Hi there! I’m <strong>Hong Bunpheng</strong>, a 4th-year
                Information Technology student with a growing passion for
                software development, mobile applications, and UX/UI design.
                I’ve spent the last few years building real skills through
                hands-on school projects—some involved writing code, others
                focused on designing beautiful and user-friendly interfaces.
              </p>
              <div className="about-box p-4 my-4 rounded-4">
                <p className="mb-1">I’ve worked on:</p>
                <ul className="ps-3">
                  <li>Mobile apps (both design and development)</li>
                  <li>
                    Web development projects (some from scratch, some improving
                    existing code)
                  </li>
                  <li>
                    UX/UI design using Figma, creating wireframes, prototypes,
                    and design systems
                  </li>
                  <li>
                    Technologies I’m familiar with: Flutter, Vue.js, Laravel,
                    HTML/CSS, and Docker
                  </li>
                </ul>
              </div>
              <div className="about-footer mt-4 small fw-semibold">
                BUILDING SOFTWARE THAT BLENDS AESTHETICS, PERFORMANCE & USER
                DELIGHT.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <ProjectsSection></ProjectsSection>

      {/* Contact Section */}
      <section id="contact" className="contact-section" ref={contactRef}>
        {/* Name box */}
        <div className="name-box">
          <h1>HONG BUNPHENG</h1>
        </div>

        {/* Time */}
        <p className="local-time">
          Local time —{" "}
          <strong>
            {new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })}
          </strong>
        </p>

        {/* Links */}
        <div className="links-grid">
          <a href="https://www.instagram.com/_zacc______?igsh=MWs3b2dpbnQ3bnNkMg%3D%3D&utm_source=qr" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://www.linkedin.com/in/hong-bunpheng-851557280?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="mailto:hongbunpheng89@gmail.com">Email Me</a>
          <a
            href="/assets/HongBunpheng(CV).pdf"
            target="_blank"
            rel="noreferrer"
          >
            View My CV
          </a>
        </div>

        {/* Copyright */}
        <p className="copyright">
          © {new Date().getFullYear()} HONG BUNPHENG. ALL RIGHTS RESERVED.
        </p>
      </section>
    </div>
  );
}

export default App;
