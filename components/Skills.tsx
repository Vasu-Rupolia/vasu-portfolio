import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="section skills-section"
      aria-labelledby="skills-title"
    >
      <div className="container skills-grid">
        <div className="reveal">
          <p className="eyebrow">TECH STACK</p>

          <h2 id="skills-title">
            The stack behind
            <br />
            the products.
          </h2>

          <p className="skills-description">
            From backend architecture to polished frontend
            experiences, I enjoy working across the entire stack.
          </p>
        </div>

        <div className="skills-list">
          {skills.map((skill, index) => (
            <span
              key={skill}
              className="skill-pill reveal"
              style={
                {
                  "--delay": `${index * 0.04}s`,
                } as React.CSSProperties
              }
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}