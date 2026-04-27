import React from "react";

const WhyChooseUs = () => {
  const data = [
    {
      icon: "🎉",
      title: "Over 1 Million",
      desc: "customers trust InsureTrust for their insurance needs",
      color: "#3b82f6",
    },
    {
      icon: "🔍",
      title: "50+ Insurers",
      desc: "compare policies easily and transparently",
      color: "#06b6d4",
    },
    {
      icon: "💰",
      title: "Best Prices",
      desc: "affordable plans for all kinds of insurance",
      color: "#22c55e",
    },
    {
      icon: "🧑‍💼",
      title: "Easy Claims",
      desc: "fast and reliable support when you need it most",
      color: "#f59e0b",
    },
  ];

  const isMobile = window.innerWidth <= 768;

  const styles = {
    section: {
      background: "#f8fafc",
      padding: "80px 20px",
    },
    container: {
      maxWidth: "1200px",
      margin: "auto",
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      gap: "40px",
      alignItems: "center",
    },
    text: {
      flex: 1,
      textAlign: isMobile ? "center" : "left",
    },
    heading: {
      fontSize: isMobile ? "26px" : "36px",
      lineHeight: "1.4",
      color: "#334155",
    },
    highlight: {
      fontWeight: "bold",
      color: "#2563eb",
    },
    cards: {
      flex: 1,
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
      gap: "20px",
    },
    card: {
      background: "white",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
      transition: "0.3s",
    },
    icon: {
      fontSize: "22px",
      marginBottom: "10px",
    },
    title: {
      marginBottom: "8px",
      fontSize: "18px",
      fontWeight: "600",
    },
    desc: {
      fontSize: "14px",
      color: "#64748b",
    },
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>

        {/* LEFT TEXT */}
        <div style={styles.text}>
          <h2 style={styles.heading}>
            What makes <br />
            <span style={styles.highlight}>InsureTrust</span> one of <br />
            India's favourite places <br />
            to buy insurance?
          </h2>
        </div>

        {/* RIGHT CARDS */}
        <div style={styles.cards}>
          {data.map((item, i) => (
            <div
              key={i}
              style={{
                ...styles.card,
                borderLeft: `4px solid ${item.color}`,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-5px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0px)")
              }
            >
              <div style={styles.icon}>{item.icon}</div>
              <h3 style={{ ...styles.title, color: item.color }}>
                {item.title}
              </h3>
              <p style={styles.desc}>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;