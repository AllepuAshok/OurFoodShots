function Services() {
  return (
    <section
      style={{
        background: "#111",
        color: "white",
        padding: "80px 20px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          color: "#FFD700",
          fontSize: "42px",
          marginBottom: "50px",
        }}
      >
        Our Services
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            background: "#1b1b1b",
            padding: "30px",
            width: "300px",
            borderRadius: "15px",
          }}
        >
          <h3>📸 Food Photography</h3>
          <p>Professional DSLR photography for restaurants and cafés.</p>
        </div>

        <div
          style={{
            background: "#1b1b1b",
            padding: "30px",
            width: "300px",
            borderRadius: "15px",
          }}
        >
          <h3>🎥 Instagram Reels</h3>
          <p>High-quality cinematic reels for social media marketing.</p>
        </div>

        <div
          style={{
            background: "#1b1b1b",
            padding: "30px",
            width: "300px",
            borderRadius: "15px",
          }}
        >
          <h3>🚀 Brand Promotion</h3>
          <p>Increase your restaurant reach with engaging food content.</p>
        </div>
      </div>
    </section>
  );
}

export default Services;