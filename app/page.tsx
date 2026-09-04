// "use client";

// import { FormEvent } from "react";

// const projects = [
//   {
//     number: "01",
//     title: "Quantora",
//     type: "AI Trading Platform",
//     description:
//       "A full-stack trading platform built with microservices, real-time market data and AI-powered market intelligence.",
//     tags: [
//       "React",
//       "Node.js",
//       "TypeScript",
//       "MySQL",
//       "Microservices",
//       "AI",
//     ],
//     href: "#",
//   },
//   {
//     number: "02",
//     title: "SkillBarter",
//     type: "Skill Exchange Platform",
//     description:
//       "A platform where people can exchange skills, connect with others and learn through meaningful skill-for-skill connections.",
//     tags: ["React", "Node.js", "Express", "MongoDB", "REST API"],
//     href: "#",
//   },
// ];

// const skills = [
//   "PHP",
//   "Laravel",
//   "Node.js",
//   "TypeScript",
//   "React",
//   "Next.js",
//   "MySQL",
//   "MongoDB",
//   "REST APIs",
//   "Microservices",
//   "Git",
//   "Linux",
// ];

// function handleSubmit(event: FormEvent<HTMLFormElement>) {
//   event.preventDefault();

//   const form = event.currentTarget;
//   const formData = new FormData(form);

//   console.log({
//     name: formData.get("name"),
//     email: formData.get("email"),
//     message: formData.get("message"),
//   });

//   alert("Thanks! Your message has been received.");
//   form.reset();
// }

// export default function Home() {
//   return (
//     <main>
//       {/* NAVBAR */}
//       <nav className="nav">
//         <div className="container nav-inner">
//           <a href="#" className="logo">
//             Vasu Rupolia<span>.</span>
//           </a>

//           <div className="nav-links">
//             <a href="#work">Work</a>
//             <a href="#skills">Skills</a>
//             <a href="#about">About</a>
//             <a href="#contact">Contact</a>
//           </div>
//         </div>
//       </nav>

//       {/* HERO */}
//       <section className="hero">
//         <div className="hero-bg-grid" />

//         <div className="container hero-grid">
//           <div className="hero-content">
//             <p className="eyebrow hero-eyebrow">
//               FULL STACK DEVELOPER
//             </p>

//             <h1>
//               I build
//               <br />
//               <span>digital products</span>
//               <br />
//               that matter.
//             </h1>

//             <p className="hero-text">
//               I&apos;m Vasu Rupolia — a full-stack developer focused on
//               building scalable web applications, APIs and products that
//               solve real problems.
//             </p>

//             <div className="hero-actions">
//               <a href="#work" className="btn btn-primary">
//                 Explore my work
//               </a>

//               <a href="#contact" className="btn btn-secondary">
//                 Let&apos;s talk
//               </a>
//             </div>
//           </div>

//           {/* PROFILE */}
//           <div className="profile-area">
//             <div className="profile-glow" />

//             <div className="profile-ring ring-one" />
//             <div className="profile-ring ring-two" />

//             <div className="profile-card">
//               <div className="profile-image-wrapper">
//                 <img
//                   src="/images/vasudev.jpg"
//                   alt="Vasu Rupolia"
//                   className="profile-photo"
//                 />
//               </div>

//               <div className="profile-info">
//                 <div>
//                   <strong>Vasu Rupolia</strong>
//                   <span>Full Stack Developer</span>
//                 </div>

//                 <div className="available">
//                   <span className="status-dot" />
//                   Building
//                 </div>
//               </div>
//             </div>

//             <div className="floating-badge badge-top">
//               <span>⚡</span>
//               Full Stack
//             </div>

//             <div className="floating-badge badge-bottom">
//               <span>⌘</span>
//               Problem Solver
//             </div>
//           </div>
//         </div>

//         <div className="scroll-indicator">
//           <span />
//           Scroll to explore
//         </div>
//       </section>

//       {/* STATS */}
//       <section className="stats">
//         <div className="container stats-grid">
//           <div className="reveal">
//             <strong>7+</strong>
//             <span>Years experience</span>
//           </div>

//           <div className="reveal">
//             <strong>2</strong>
//             <span>Featured products</span>
//           </div>

//           <div className="reveal">
//             <strong>∞</strong>
//             <span>Things still to build</span>
//           </div>
//         </div>
//       </section>

//       {/* WORK */}
//       <section id="work" className="section">
//         <div className="container">
//           <div className="section-heading reveal">
//             <p className="eyebrow">FEATURED WORK</p>

//             <h2>
//               Two products.
//               <br />
//               Built from scratch.
//             </h2>

//             <p>
//               Rather than filling this portfolio with dozens of small
//               projects, these are the two products I want to put front
//               and center.
//             </p>
//           </div>

//           <div className="projects-grid">
//             {projects.map((project, index) => (
//               <article
//                 className={`project-card reveal project-${index + 1}`}
//                 key={project.title}
//               >
//                 <div className="project-top">
//                   <div className="project-number">
//                     {project.number}
//                   </div>

//                   <div className="project-arrow">↗</div>
//                 </div>

//                 <p className="project-type">{project.type}</p>

//                 <h3>{project.title}</h3>

//                 <p className="project-description">
//                   {project.description}
//                 </p>

//                 <div className="tags">
//                   {project.tags.map((tag) => (
//                     <span key={tag}>{tag}</span>
//                   ))}
//                 </div>

//                 <a href={project.href} className="project-link">
//                   Explore project
//                   <span>→</span>
//                 </a>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* SKILLS */}
//       <section id="skills" className="section skills-section">
//         <div className="container skills-grid">
//           <div className="reveal">
//             <p className="eyebrow">TECH STACK</p>

//             <h2>
//               The stack behind
//               <br />
//               the products.
//             </h2>

//             <p className="skills-description">
//               From backend architecture to polished frontend
//               experiences, I enjoy working across the entire stack.
//             </p>
//           </div>

//           <div className="skills-list">
//             {skills.map((skill, index) => (
//               <span
//                 key={skill}
//                 className="skill-pill reveal"
//                 style={
//                   {
//                     "--delay": `${index * 0.04}s`,
//                   } as React.CSSProperties
//                 }
//               >
//                 {skill}
//               </span>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ABOUT */}
//       <section id="about" className="section">
//         <div className="container about-grid">
//           <div className="reveal">
//             <p className="eyebrow">ABOUT ME</p>

//             <h2>
//               I like building
//               <br />
//               real things.
//             </h2>
//           </div>

//           <div className="about-text reveal">
//             <p>
//               I&apos;m a full-stack developer who enjoys taking an idea
//               from concept to a working product.
//             </p>

//             <p>
//               My work spans backend architecture, frontend applications,
//               databases, APIs and deployment. I enjoy solving the
//               problems that sit between different parts of a system.
//             </p>

//             <p>
//               These days I&apos;m particularly interested in combining
//               software engineering with AI to build useful products.
//             </p>

//             <div className="about-line" />
//           </div>
//         </div>
//       </section>

//       {/* CONTACT */}
//       <section id="contact" className="contact-section">
//         <div className="container contact-grid">
//           <div className="contact-copy reveal">
//             <p className="eyebrow">GET IN TOUCH</p>

//             <h2>
//               Have an idea?
//               <br />
//               Let&apos;s build it.
//             </h2>

//             <p>
//               Whether you have a project in mind, want to discuss an
//               opportunity, or simply want to say hello — send me a
//               message.
//             </p>
//           </div>

//           <form
//             className="contact-form reveal"
//             onSubmit={handleSubmit}
//           >
//             <div className="form-row">
//               <div className="form-field">
//                 <label htmlFor="name">Name</label>

//                 <input
//                   id="name"
//                   name="name"
//                   type="text"
//                   placeholder="Your name"
//                   required
//                 />
//               </div>

//               <div className="form-field">
//                 <label htmlFor="email">Email</label>

//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   placeholder="you@example.com"
//                   required
//                 />
//               </div>
//             </div>

//             <div className="form-field">
//               <label htmlFor="message">Message</label>

//               <textarea
//                 id="message"
//                 name="message"
//                 rows={6}
//                 placeholder="Tell me about your project..."
//                 required
//               />
//             </div>

//             <button type="submit" className="btn btn-primary submit-btn">
//               Send message
//               <span>→</span>
//             </button>
//           </form>
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer>
//         <div className="container footer-inner">
//           <span>© 2026 Vasu Rupolia</span>

//           <div>
//             <a href="#work">Work</a>
//             <a href="#about">About</a>
//             <a href="#contact">Contact</a>
//           </div>
//         </div>
//       </footer>
//     </main>
//   );
// }

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Stats />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}