export default function Navbar() {
  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="container nav-inner">
        <a href="#" className="logo" aria-label="Vasu Rupolia home">
          Vasu Rupolia<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}