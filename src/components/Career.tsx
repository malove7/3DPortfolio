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
                <h4>Technical Head</h4>
                <h5>Space Stem</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Pioneered an ERP that digitised every department, creating a
              paper-free business with streamlined information flow across all
              sites. Rolled out Agile Scrum methodology, set up KPIs and
              appraisals, and maintained the flagship e-commerce website.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Technical Project Manager</h4>
                <h5>Space Stem</h5>
              </div>
              <h3>2017</h3>
            </div>
            <p>
              Architected scalable systems using ABP Framework, ASP.NET Core,
              Angular, Azure Blob, Azure App Services, Azure Service Bus, and
              Azure DevOps. Implemented best practices and Agile methodologies
              across development teams in India and the UK.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Technical Lead</h4>
                <h5>Space Stem</h5>
              </div>
              <h3>2015</h3>
            </div>
            <p>
              Led technical delivery and mentored development teams. Involved
              in architecture, design, and implementation of software solutions
              specialising in Microsoft technologies and cloud solutions.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Team Leader</h4>
                <h5>Value Chain Solutions India Pvt. Ltd.</h5>
              </div>
              <h3>2013</h3>
            </div>
            <p>
              Led development teams delivering enterprise software solutions.
              Participated in all phases of the software lifecycle — requirements,
              architecture, design, implementation, testing, deployment, and support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
