import React, { useEffect, useState } from "react";
import "../styles/Message.css";

const Message = () => {
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    setShowMessage(true);
  }, []);

  return (
    <div className="message-section">
      <div className={`message-card ${showMessage ? "visible" : ""}`}>
        <div className="heart-decoration">❤️</div>

        <h2 className="message-title">Dear Aunti Ji,</h2>

        <div className="message-content">
          <p className="wishes-text">
            Happy Birthday! 🎈 May your day be filled with smiles, laughter, and
            beautiful moments. 🎂💖
          </p>

          <div className="blessings-container">
            <div className="blessing-item">
              <span className="blessing-emoji">💫</span>
              <span>May your day be filled with joy</span>
            </div>
            <div className="blessing-item">
              <span className="blessing-emoji">🌟</span>
              <span>May your heart be filled with love</span>
            </div>
            <div className="blessing-item">
              <span className="blessing-emoji">✨</span>
              <span>May your life be filled with happiness</span>
            </div>
          </div>

          <p className="signature">
            With Lots of Love and Warm Wishes ❤️
            <br />
            {/* <span className="family-name">From Your Loving Family</span> */}
          </p>
        </div>

        <div className="floating-hearts">
          <span>❤️</span>
          <span>💖</span>
          <span>💗</span>
          <span>💓</span>
          <span>💕</span>
          <span>💝</span>
        </div>
      </div>

      <div className="birthday-footer">
        <p className="footer-text">Happy 46th Birthday Aunti Ji! 🎂🎉🎈</p>
      </div>
    </div>
  );
};

export default Message;
