function Landing() {
  return (
    <div
      className="hero"
      style={{
        backgroundImage: "url(/hero-bg.jpg)",
      }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1>We Build Amazing Products</h1>
        <p>High quality projects for modern businesses</p>
        <button>Get Started</button>
      </div>
    </div>
  );
}

export default Landing;
