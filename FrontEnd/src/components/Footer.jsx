import React, { useState, useEffect } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggle = (index) => {
    if (isMobile) {
      setOpenIndex(openIndex === index ? null : index);
    }
  };

  // Sections
  const sections = [
    {
      title: "Insurance",
      links: [
        { name: "General Insurance" },
        { name: "Life Insurance" },
        { name: "Health Insurance" },
      ],
    },
    {
      title: "Calculators",
      links: [
        {
          name: "EMI Calculator",
          url: "https://www.taxmanager.in/tm360/tools/Calculator/emi-calculator",
        },
        { name: "Tax Calculator" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Articles" },
        { name: "Reviews" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About" },
        { name: "Careers" },
      ],
    },
  ];

  // Social links
  const socialLinks = [
    { icon: FaFacebookF, url: "https://facebook.com" },
    { icon: FaTwitter, url: "https://twitter.com" },
    { icon: FaLinkedinIn, url: "https://linkedin.com" },
    { icon: FaYoutube, url: "https://youtube.com" },
  ];

  // Styles
  const styles = {
    footer: {
      background: "#0b1f3a",
      color: "white",
      padding: "50px 20px",
    },
    container: {
      maxWidth: "1200px",
      margin: "auto",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)",
      gap: "30px",
    },
    title: {
      background: "none",
      border: "none",
      color: "white",
      fontSize: "18px",
      fontWeight: "bold",
      width: "100%",
      textAlign: "left",
      display: "flex",
      justifyContent: "space-between",
      cursor: isMobile ? "pointer" : "default",
    },
    links: (active) => ({
      listStyle: "none",
      padding: 0,
      marginTop: "10px",
      overflow: "hidden",
      maxHeight: isMobile ? (active ? "150px" : "0px") : "none",
      transition: "max-height 0.3s ease",
    }),
    linkItem: {
      color: "#cbd5e1",
      margin: "6px 0",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      cursor: "pointer",
    },
    checkLink: {
      color: "#3b82f6",
      fontSize: "12px",
      textDecoration: "underline",
    },
    payments: {
      display: "flex",
      gap: "10px",
      marginTop: "30px",
      flexWrap: "wrap",
    },
    paymentBox: {
      background: "white",
      color: "black",
      padding: "8px 12px",
      borderRadius: "6px",
      fontSize: "12px",
    },
    social: {
      display: "flex",
      gap: "12px",
      marginTop: "30px",
    },
    socialIcon: {
      background: "#132d52",
      padding: "12px",
      borderRadius: "50%",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      transition: "0.3s",
    },
    bottom: {
      marginTop: "30px",
      borderTop: "1px solid #475569",
      paddingTop: "15px",
      textAlign: "center",
      color: "#94a3b8",
      fontSize: "14px",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>

        {/* GRID */}
        <div style={styles.grid}>
          {sections.map((section, index) => (
            <div key={index}>
              <button style={styles.title} onClick={() => toggle(index)}>
                {section.title}
                {isMobile && (
                  <span>{openIndex === index ? "-" : "+"}</span>
                )}
              </button>

              <ul style={styles.links(openIndex === index)}>
                {section.links.map((link, i) => (
                  <li key={i} style={styles.linkItem}>
                    <span
                      onMouseEnter={(e) =>
                        (e.target.style.color = "#3b82f6")
                      }
                      onMouseLeave={(e) =>
                        (e.target.style.color = "#cbd5e1")
                      }
                    >
                      {link.name}
                    </span>

                    {link.url && (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={styles.checkLink}
                      >
                        Check →
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* PAYMENTS */}
        <div style={styles.payments}>
          <span style={styles.paymentBox}>VISA</span>
          <span style={styles.paymentBox}>MASTERCARD</span>
          <span style={styles.paymentBox}>PAYTM</span>
          <span style={styles.paymentBox}>RUPAY</span>
        </div>

        {/* SOCIAL ICONS */}
        <div style={styles.social}>
          {socialLinks.map((item, i) => {
            const Icon = item.icon;
            return (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.socialIcon}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#2563eb")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#132d52")
                }
              >
                <Icon size={16} />
              </a>
            );
          })}
        </div>

        {/* BOTTOM */}
        <div style={styles.bottom}>
          © 2026 InsureTrust. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;