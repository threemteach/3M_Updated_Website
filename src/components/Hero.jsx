import Navbar from './Navbar';
import RotatingSpinner from './RotatingSpinner';

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="bg-layer bg-top" />
        <div className="white-circle" />
        <img
          src="/Two_iPhones_showing_fitness_app_202607140403 1 2.png"
          alt="3M App"
          className="mockup"
        />

        <img src="/Group 43.png" alt="" className="shapes" />

        <div className="hero-text">
          <h1>
            Where Ambition
            <br />
            Meets Engineering
          </h1>
          <RotatingSpinner />

          {/* Desktop-only buttons rendered below spinner inside hero-text */}
          <div className="hero-buttons desktop-only-buttons">
            <a href="#work" className="btn-outline">
              <span>See Our Work</span>
            </a>
            <a href="#contact" className="btn-solid">
              <span>Get a free quote</span>
            </a>
          </div>
        </div>

        <Navbar />
      </section>

    </>
  );
}
