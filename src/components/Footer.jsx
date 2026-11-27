function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">🎯</div>
            <div>
              <h3>Intern<span>Track</span></h3>
              <p>Student Internship Tracker</p>
            </div>
          </div>

          <div className="footer-team">
            <h4>👨‍💻 Developed & Maintained By</h4>
            <div className="footer-members">
              <div className="footer-member">
                <span className="member-avatar">AK</span>
                <div>
                  <strong>Abhinav Kumar</strong>
                  <span>CSE — Section CSE-11</span>
                </div>
              </div>
              <div className="footer-member">
                <span className="member-avatar">AU</span>
                <div>
                  <strong>Abhay Uttam</strong>
                  <span>CSE — Section CSE-11</span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-info">
            <h4>🛠️ Tech Stack</h4>
            <div className="footer-tech-tags">
              <span className="tech-tag">React</span>
              <span className="tech-tag">JavaScript</span>
              <span className="tech-tag">Vite</span>
              <span className="tech-tag">CSS3</span>
              <span className="tech-tag">localStorage</span>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <div className="footer-fsd-badge">
            <span>🚀</span> Full Stack Development Team
          </div>
          <div className="footer-copyright">
            ©️ 2026 ABESEC Ghaziabad. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
