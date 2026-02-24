import { useNavigate } from "react-router-dom";

const Home = () => {
  const nav = useNavigate();

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">

        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="hero-video"
        >
          <source src="/VoteVideo.mp4" type="video/mp4" />
        </video>

        {/* Content */}
        <div className="hero-overlay">
          <h1>Building Trust Through Transparent Elections</h1>

          <p>
            Empowering citizens with secure reporting, live monitoring,
            and verified public election insights.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => nav("/dashboard")}
            >
              Explore Live Dashboard
            </button>

            <button
              className="secondary-btn"
              onClick={() => nav("/reports")}
            >
              Submit a Report
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features">
        <h2>Key Platform Highlights</h2>

        <div className="feature-cards">
          <div className="card">
            <h3>Live Election Insights</h3>
            <p>
              Stay updated with real-time data, voter turnout tracking,
              and activity monitoring.
            </p>
          </div>

          <div className="card">
            <h3>Confidential Issue Reporting</h3>
            <p>
              Safely submit complaints with secure encrypted data handling.
            </p>
          </div>

          <div className="card">
            <h3>Open Data & Transparency</h3>
            <p>
              Access verified analytics and transparent public information
              anytime.
            </p>
          </div>
        </div>
      </section>

      {/* WORKFLOW SECTION */}
      <section className="how">
        <h2>Simple & Secure Process</h2>
        <p>Follow these easy steps to participate responsibly.</p>

        <div className="steps">
          <div>
            <div className="icon">📝</div>
            <h4>Create an Account</h4>
          </div>
          <div>
            <div className="icon">📢</div>
            <h4>Raise Concerns</h4>
          </div>
          <div>
            <div className="icon">📈</div>
            <h4>Track Public Data</h4>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta">
        <h2>Be a Responsible Digital Voter</h2>
        <p>
          Join our platform and help strengthen transparent democratic systems.
        </p>

        <button
          className="cta-btn"
          onClick={() => nav("/signup")}
        >
          Create Your Account
        </button>
      </section>
    </>
  );
};

export default Home;