import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Junior Web Developer & Video Editor</h4>
                <h5>Freelance</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Constructed lively, responsive web designs using HTML5, CSS3, JavaScript.
              Dramatically boosted application performance by 55% using caching techniques
              and proper MVC design patterns. Proficient in Git version control.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Entry Level Full Stack Developer & Video Editor</h4>
                <h5>Freelance</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Developed novel features improving web app usability, leading to 30% increase
              in user retention. Built an Amazon-like web app from scratch using React and
              Node.js. Achieved 100% Lighthouse Accessibility score.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. Computer Science & Engineering</h4>
                <h5>Sant Gadge Baba Amravati University</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Studying at College of Engineering and Technology, Akola. Specializing in
              Web Technologies and Video Editing (After Effects). Implemented various
              web projects including responsive product buying sites.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
