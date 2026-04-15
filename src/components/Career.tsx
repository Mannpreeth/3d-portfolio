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
                <h4>AI Engineer Intern</h4>
                <h5>Orbitsoft</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Contributing to AI-driven product development and engineering
              workflows, supporting model integration and deployment pipelines.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Research Assistant</h4>
                <h5>University of Sheffield</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developing reconfigurable hardware security primitives for RISC-V
              under the RISE: Hardware Roots-of-Trust initiative. Researching
              DRAM-based PUFs for secure key generation; analysing entropy,
              reliability, and BER metrics using Python and MATLAB. Collaborating
              with WIZnet and Siemens Germany GmbH.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Research Assistant</h4>
                <h5>Coacharya · PES University</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Led end-to-end development of an AI-enabled coaching platform using
              React.js, Node.js, and Docker. Engineered a RAG-powered chatbot
              (OpenAI, Mistral, Gemini, Llama 3.1) and built a CRM in Python and
              MySQL translating natural language into SQL queries.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer</h4>
                <h5>Valenta AI · Bengaluru</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Built an AI-powered platform (TensorFlow, PyTorch, Python) integrated
              with ZOHO Portal, improving HR data processing accuracy by 30%.
              Developed backend services with Node.js and REST APIs; designed
              React.js / Next.js front-end components; implemented CI/CD pipelines
              using AWS, Docker, and GitHub Actions.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>PLC Programmer</h4>
                <h5>Siemens · Bengaluru</h5>
              </div>
              <h3>2021–22</h3>
            </div>
            <p>
              Designed fault-tolerant PLC architectures (Siemens TIA Portal,
              Ladder Logic, C), increasing system uptime by 60%. Integrated PLCs
              with SCADA systems and applied cybersecurity best practices to
              safeguard critical automation infrastructure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
