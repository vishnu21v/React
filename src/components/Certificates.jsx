import React, { useEffect, useRef } from "react";

// Matches the Certifications line of the resume and LinkedIn.
// Add a "link" when you have a public certificate URL; cards without one show no button.
const certificates = [
  {
    title: "Python Basics",
    img: "https://live.staticflickr.com/65535/53899268518_3575c933be.jpg",
    link: "https://www.coursera.org/account/accomplishments/verify/SSSMYYZBFZGG",
  },
  {
    title: "Machine Learning",
    img: "https://live.staticflickr.com/65535/53899235528_414cab1796.jpg",
    link: "https://live.staticflickr.com/65535/53899235528_414cab1796.jpg",
  },
  {
    title: "Foundations of User Experience (UX) Design",
    img: "https://live.staticflickr.com/65535/53899585713_3cdac9e60c_w.jpg",
    link: "https://www.coursera.org/account/accomplishments/verify/RQ976Q5JK4F6",
  },
  {
    title: "Google Data Analytics: Foundations: Data, Data, Everywhere",
    img: "https://live.staticflickr.com/65535/55737839213_4b8c1755a2_b.jpg",
    link: "https://www.coursera.org/account/accomplishments/verify/JR4MKTQ9ZSP8",
  },
  {
    title: "DSCubed Kaggle Competition (Sem 1 2026)",
    img: "https://live.staticflickr.com/65535/55737889214_9fd1dd196a_b.jpg",
    link: "https://credsverse.com/credentials/94decaba-26ee-4fbf-b8bf-a799ad0631e0?preview=1",
  },
];

export default function Certificates({ className }) {
  const trackRef = useRef(null);
  const rafRef = useRef(null);
  const offsetRef = useRef(0);
  const isPausedRef = useRef(false);

  useEffect(() => {

    if (window.matchMedia("(max-width: 768px)").matches) return;

    const track = trackRef.current;
    const speed = 0.35; // scrolling speed
    const gap = 32;
    const cardWidth = 400 + gap;

    // Clone the first few cards to prevent gap
    const clones = Array.from(track.children).map((child) => child.cloneNode(true));
    clones.forEach((clone) => track.appendChild(clone));

    const animate = () => {
      if (!isPausedRef.current) {
        offsetRef.current -= speed;
        track.style.transform = `translateX(${offsetRef.current}px)`;

        if (Math.abs(offsetRef.current) >= cardWidth) {
          const first = track.children[0];
          track.appendChild(first);
          offsetRef.current += cardWidth;
          track.style.transform = `translateX(${offsetRef.current}px)`;
        }
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const handleMouseEnter = () => {
    isPausedRef.current = true;
  };

  const handleMouseLeave = () => {
    isPausedRef.current = false;
  };

  return (
    <section id="certificates" className={`${className}`}>
      <h2 className="section-title">Certificates</h2>

      <div
        className="cer-slider"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="cer-track" ref={trackRef}>
          {certificates.map((cert, i) => (
            <div className="cer-item" key={i}>
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    {cert.img ? (
                      <img src={cert.img} alt={cert.title} className="cerimg" />
                    ) : (
                      <h2 style={{ padding: "1.5rem", textAlign: "center" }}>{cert.title}</h2>
                    )}
                  </div>

                  <div className="flip-card-back">
                    <h2>{cert.title}</h2>
                    {cert.link && (
                      <a href={cert.link} target="_blank" rel="noreferrer">
                        View Certificate →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}