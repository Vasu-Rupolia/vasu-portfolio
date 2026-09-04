export default function About() {
  return (
    <section
      id="about"
      className="section"
      aria-labelledby="about-title"
    >
      <div className="container about-grid">
        <div className="reveal">
          <p className="eyebrow">ABOUT ME</p>

          <h2 id="about-title">
            I like building
            <br />
            real things.
          </h2>
        </div>

        <div className="about-text reveal">
          <p>
            I&apos;m a full-stack developer who enjoys taking an idea
            from concept to a working product.
          </p>

          <p>
            My work spans backend architecture, frontend applications,
            databases, APIs and deployment. I enjoy solving the
            problems that sit between different parts of a system.
          </p>

          <p>
            These days I&apos;m particularly interested in combining
            software engineering with AI to build useful products.
          </p>

          <div className="about-line" />
        </div>
      </div>
    </section>
  );
}