import { useState, useEffect } from "react";

const HeroSlider = () => {
  const images = ["/1.jpg", "/8.jpg", "/5.jpg"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={container}>
      <img src={images[index]} alt="slider" style={image} />
    </div>
  );
};

const container = {
  width: "100%",
  height: "250px",   
  borderRadius: "20px",
  overflow: "hidden"
};

const image = {
  width: "100%",
  height: "100%",
  objectFit: "cover"
};

export default HeroSlider;