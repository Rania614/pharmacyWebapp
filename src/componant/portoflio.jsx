import work1 from '../assets/images/work-1.jpg';
import work2 from '../assets/images/work-2.jpg';
import work3 from '../assets/images/work-3.jpg'; 

 function Portfolio() {
      return (
        <section id="portfolio" className="portfolio">
          <div className="container mx-auto px-4">
            <div className="section-header">
              <h2>My Portfolio</h2>
              <p>Recent projects I've worked on</p>
            </div>
            <div className="portfolio-grid">
              <div className="portfolio-item">
                <img src={work1} alt="Project 1" />
                <div className="portfolio-overlay">
                  <h3>E-commerce Website</h3>
                  <p>Web Development</p>
                  <a href="#" className="btn btn-primary">View Project</a>
                </div>
              </div>
              <div className="portfolio-item">
                <img src={work2} alt="Project 2" />
                <div className="portfolio-overlay">
                  <h3>Mobile App Design</h3>
                  <p>UI/UX Design</p>
                  <a href="#" className="btn btn-primary">View Project</a>
                </div>
              </div>
              <div className="portfolio-item">
                <img src={work3} alt="Project 3" />
                <div className="portfolio-overlay">
                  <h3>Dashboard UI</h3>
                  <p>Web Design</p>
                  <a href="#" className="btn btn-primary">View Project</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }
    export default Portfolio;
