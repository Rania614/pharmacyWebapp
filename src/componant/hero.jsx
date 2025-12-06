 function Hero() {
      return (
        <section id="home" className="hero">
          <div className="container mx-auto px-4">
            <div className="hero-content">
              <h1 className="hero-title">
                I'm <span className="highlight">Alice</span>
              </h1>
              <p className="hero-subtitle">
                Full Stack Developer & UI/UX Designer
              </p>
              <div className="hero-buttons">
                <a href="#portfolio" className="btn btn-primary">
                  View My Work
                </a>
                <a href="#contact" className="btn btn-secondary">
                  Contact Me
                </a>
              </div>
            </div>
          </div>
        </section>
      );
    }
    export default Hero;