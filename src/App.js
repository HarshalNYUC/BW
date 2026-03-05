import React, { useState, useEffect } from "react";
import Confetti from "react-confetti";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Message from "./components/Message";
import "./styles/App.css";

function App() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    // Stop confetti after 10 seconds
    const timer = setTimeout(() => setShowConfetti(false), 10000);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="App">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={true}
          numberOfPieces={500}
          colors={["#ff6b6b", "#4ecdc4", "#ffe66d", "#ff9f1c", "#bf7af0"]}
        />
      )}
      <Hero />
      <Gallery />
      <Message />
    </div>
  );
}

export default App;
