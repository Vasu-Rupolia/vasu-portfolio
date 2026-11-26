import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg-grid" />

      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">
            FULL STACK DEVELOPER
          </p>

          <h1 id="hero-title">
            I build
            <br />
            <span>digital products</span>
            <br />
            that matter.
          </h1>

          <p className="hero-text">
            I&apos;m Vasu Rupolia — a full-stack developer focused on
            building scalable web applications, APIs and products that
            solve real problems.
          </p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              Explore my work
            </a>

            <a href="#contact" className="btn btn-secondary">
              Let&apos;s talk
            </a>
          </div>
        </div>

        <div className="profile-area">
          <div className="profile-glow" />

          <div className="profile-ring ring-one" />
          <div className="profile-ring ring-two" />

          <div className="profile-card">
            <div className="profile-image-wrapper">
              <Image
                src="/images/vasudev.jpg"
                alt="Vasu Rupolia, Full Stack Developer"
                width={720}
                height={780}
                priority
                sizes="(max-width: 800px) 82vw, 360px"
                className="profile-photo"
              />
            </div>

            <div className="profile-info">
              <div>
                <strong>Vasu Rupolia</strong>
                <span>Full Stack Developer</span>
              </div>

              <div className="available">
                <span className="status-dot" />
                Available
              </div>
            </div>
          </div>

          {/* <div className="floating-badge badge-top">
            <span>⚡</span>
            Full Stack
          </div>

          <div className="floating-badge badge-bottom">
            <span>⌘</span>
            Problem Solver
          </div> */}
        </div>
      </div>

      <div className="scroll-indicator" aria-hidden="true">
        <span />
        Scroll to explore
      </div>
    </section>
  );
}