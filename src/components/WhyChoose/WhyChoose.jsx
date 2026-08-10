function WhyChoose() {
  const features = [
    {
      title: "📸 Professional Shoots",
      description: "High-quality food photography using premium equipment.",
    },
    {
      title: "⚡ Fast Delivery",
      description: "Edited photos and reels delivered within 24–48 hours.",
    },
    {
      title: "🎥 Viral Reels",
      description: "Create engaging Instagram and YouTube Shorts content.",
    },
    {
      title: "📍 Local Creators",
      description: "Book talented food creators near your restaurant.",
    },
  ];

  return (
    <section
      style={{
        background: "#111",
        color: "white",
        padding: "80px 20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#FFD700",
          fontSize: "42px",
          marginBottom: "50px",
        }}
      >
        Why Choose OurFoodShots?
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {features.map((item) => (
          <div
            key={item.title}
            style={{
              background: "#1b1b1b",
              padding: "30px",
              borderRadius: "15px",
              border: "2px solid #FFD700",
            }}
          >
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChoose;