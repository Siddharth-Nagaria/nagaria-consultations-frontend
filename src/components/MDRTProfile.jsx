import './MDRTProfile.css';

const MDRTProfile = () => {
  return (
    <section className="mdrt-profile-section">
      <div className="mdrt-container">
        <div className="mdrt-card">
          <div className="mdrt-photo-column">
            <div className="photo-frame">
              <img 
                src="/assets/Profile_Papa.jpg" 
                alt="Mr. X - MDRT & Court of the Table Achiever"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x500/667eea/ffffff?text=Mr.+X';
                }}
              />
              <div className="photo-overlay">
                <div className="achievement-badge">
                  <span className="badge-text">MDRT</span>
                  <span className="badge-subtext">21+ Years</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mdrt-content-column">
            <div className="content-wrapper">
              <div className="title-section">
                <h2 className="mdrt-title">Mr. Pawan Nagaria</h2>
                <p className="mdrt-subtitle">MDRT & Court of the Table Achiever</p>
                <div className="title-divider"></div>
              </div>
              
              <div className="mdrt-description">
                <p>
                  <strong>Mr. Pawan Nagaria</strong> is a highly accomplished financial advisor with over 
                  <span className="highlight"> 21 years of continuous qualification</span> for the 
                  <strong> Million Dollar Round Table (MDRT)</strong>, a global association that 
                  honors the top life insurance and financial services professionals. MDRT members 
                  represent the highest standards of ethics, professional knowledge, and client service.
                </p>
                
                <p>
                  He has also achieved the prestigious <strong>Court of the Table (COT)</strong> recognition, 
                  awarded to advisors who produce at three times the MDRT qualification level — placing him 
                  <span className="highlight"> among the most elite financial advisors worldwide</span>.
                </p>
                
                <p>
                  With more than two decades of experience, Mr. Pawan Nagaria provides expert guidance, proven strategies, 
                  and a deep commitment to helping clients achieve long-term financial security.
                </p>
              </div>

              <div className="achievements-badges">
                <div className="badge-item">
                  <div className="badge-icon">🏆</div>
                  <div className="badge-info">
                    <h4>MDRT Member</h4>
                    <p>21+ Years Qualified</p>
                  </div>
                </div>
                <div className="badge-item">
                  <div className="badge-icon">⭐</div>
                  <div className="badge-info">
                    <h4>Court of the Table</h4>
                    <p>Elite Recognition</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MDRTProfile;
