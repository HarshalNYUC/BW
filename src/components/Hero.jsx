import React, { useEffect, useState } from "react";
import "../styles/Hero.css";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="hero-container">
      <div className="floating-emojis">
        <span className="emoji">🎂</span>
        <span className="emoji">🎉</span>
        <span className="emoji">🎈</span>
        <span className="emoji">✨</span>
        <span className="emoji">💝</span>
        <span className="emoji">🌸</span>
        <span className="emoji">🌟</span>
        <span className="emoji">🎊</span>
      </div>

      <div className={`hero-content ${isVisible ? "visible" : ""}`}>
        <h1 className="birthday-title">
          <span className="happy">Happy</span>
          <span className="birthday">46th Birthday</span>
        </h1>

        <h2 className="name-title">Aunti Ji! 🎉</h2>

        <div className="cake-container">
          <div className="cake">
            <div className="plate"></div>
            <div className="layer layer-bottom"></div>
            <div className="layer layer-middle"></div>
            <div className="layer layer-top"></div>
            <div className="icing"></div>
            <div className="candle">
              <div className="flame"></div>
            </div>
          </div>
        </div>

        <p className="age-message">
          Celebrating 46 beautiful years of spreading love and joy! ✨
        </p>
      </div>
    </div>
  );
};

export default Hero;
