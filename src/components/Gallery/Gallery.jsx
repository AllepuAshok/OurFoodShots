function Gallery() {
  const foods = [
    "🍕 Pizza",
    "🍔 Burger",
    "🍜 Noodles",
    "🍩 Donut",
    "☕ Coffee",
    "🍹 Mocktail",
  ];

  return (
    <section
      style={{
        background: "#0d0d0d",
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
        Featured Food Gallery
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {foods.map((food) => (
          <div
            key={food}
            style={{
              background: "#1b1b1b",
              borderRadius: "15px",
              padding: "40px",
              fontSize: "28px",
              border: "2px solid #FFD700",
            }}
          >
            {food}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;