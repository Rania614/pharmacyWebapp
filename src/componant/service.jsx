function Services() {
      return (
        <section id="services" className="services">
          <div className="container mx-auto px-4">
            <div className="section-header">
              <h2>My Services</h2>
              <p>What I can do for you</p>
            </div>
            <div className="services-grid">
              <div className="service-card">
                <i className="bi bi-code-slash"></i>
                <h3>Web Development</h3>
                <p>
                  Custom web applications built with modern technologies and best
                  practices.
                </p>
              </div>
              <div className="service-card">
                <i className="bi bi-palette"></i>
                <h3>UI/UX Design</h3>
                <p>
                  Beautiful and intuitive user interfaces that enhance user
                  experience.
                </p>
              </div>
              <div className="service-card">
                <i className="bi bi-phone"></i>
                <h3>Mobile Development</h3>
                <p>Cross-platform mobile applications for iOS and Android.</p>
              </div>
              <div className="service-card">
                <i className="bi bi-graph-up"></i>
                <h3>SEO Optimization</h3>
                <p>
                  Improve your website's visibility and ranking in search engines.
                </p>
              </div>
            </div>
          </div>
        </section>
      );
    }
    export default Services;
