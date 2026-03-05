import React, { useEffect, useRef, useState } from "react";
import "../styles/Gallery.css";

// Import images
import image1 from "../assets/images/image1.jpeg";
import image2 from "../assets/images/image2.jpeg";
import image3 from "../assets/images/image3.jpg";

const Gallery = () => {
  const [visibleItems, setVisibleItems] = useState([false, false, false]);
  const galleryRefs = [useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    const observers = galleryRefs.map((ref, index) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleItems((prev) => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }
          });
        },
        { threshold: 0.5, triggerOnce: true },
      );

      if (ref.current) {
        observer.observe(ref.current);
      }

      return observer;
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const images = [
    { src: image1, alt: "Memory 1" },
    { src: image2, alt: "Memory 2" },
    { src: image3, alt: "Memory 3" },
  ];

  return (
    <div className="gallery-section">
      <h2 className="gallery-title">Beautiful Memories ✨</h2>
      <p className="gallery-subtitle">Capturing moments that last forever ❤️</p>

      <div className="gallery-grid">
        {images.map((image, index) => (
          <div
            key={index}
            ref={galleryRefs[index]}
            className={`gallery-item ${visibleItems[index] ? "visible" : ""}`}
            style={{ transitionDelay: `${index * 0.2}s` }}
          >
            <div className="image-container">
              <img src={image.src} alt={image.alt} />
              <div className="image-overlay">
                <span className="overlay-emoji">
                  {index === 0 ? "💝" : index === 1 ? "🌸" : "🌟"}
                </span>
                <span className="overlay-text">Precious Moment</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
