const testimonial2 = "./assets/images/testimonial-2.jpg";

function About() {
  return (
    <section id="about" className="about">
      <div className="container mx-auto px-4">
        <div className="section-header">
          <h2>About Me</h2>
          <p>Get to know me better</p>
        </div>
        <div className="about-content">
          <div className="about-image">
            {/* <img src={testimonial2} alt="Profile Image" /> */}
          </div>
          <div className="about-text">
            <h3>Who am I?</h3>
            <p>
              I'm a passionate Full Stack Developer with expertise in creating
              modern web applications. With over 5 years of experience, I
              specialize in building responsive and user-friendly websites.
            </p>
            <div className="skills">
              <div className="skill">
                <span>HTML/CSS</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: "95%" }}></div>
                </div>
              </div>
              <div className="skill">
                <span>JavaScript</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: "90%" }}></div>
                </div>
              </div>
              <div className="skill">
                <span>React</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: "85%" }}></div>
                </div>
              </div>
              <div className="skill">
                <span>Node.js</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: "80%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;
