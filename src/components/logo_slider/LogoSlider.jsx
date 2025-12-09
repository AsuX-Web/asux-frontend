"use client";
import Image from "next/image";

const logos = [
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/google.svg",
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/microsoft.svg",
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/amazonaws.svg",
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/facebook.svg",
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/ibm.svg",
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/intel.svg",
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/nvidia.svg",
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/amd.svg",
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/salesforce.svg",
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/oracle.svg",
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/netflix.svg",
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/tesla.svg",
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/spotify.svg",
  "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/twitter.svg",

  "/logos/1.png",
  "/logos/2.png",
  "/logos/3.png",
  "/logos/4.png",
  "/logos/6.png",
  "/logos/7.png",
  "/logos/8.png",
  "/logos/9.png",
  "/logos/10.png",
  "/logos/5.png",
];

export default function LogoSlider() {
  return (
    <>
      <section className="overflow-hidden max-w-7xl mx-auto py-10 items-center justify-center">
        <div className="slider-container fade-sides">
          <div className="slider-track">
            {logos.concat(logos).map((logo, index) => (
              <div className="logo-slide" key={index}>
                <div className="service-card logo-item">
                  <img
                    src={logo}
                    alt={`Logo ${index + 1}`}
                    className="logo-img"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Animation & Styling here */}
      <style jsx>{`
        .slider-container {
          width: 100%;
          overflow: hidden;
          position: relative;
          margin: 40px 0;
          padding: 30px 0;
        }

        .slider-track {
          display: flex;
          animation: scroll 25s linear infinite;
          width: calc(200px * 14);
        }

        .slider-container:hover .slider-track {
          animation-play-state: paused;
        }

        .logo-slide {
          height: 120px;
          width: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          padding: 15px;
          transition: transform 0.3s ease;
        }

        .logo-slide:hover {
          transform: translateY(-5px);
        }

        .logo-item {
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          width: 160px;
          height: 90px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 15px;
          transition: all 0.3s ease;
        }

        .logo-item:hover {
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
        }

        .logo-img {
          max-width: 100%;
          max-height: 100%;
          // filter: grayscale(100%);
          filter: invert(1);
          opacity: 0.8;
          transition: all 0.3s ease;
        }

        .logo-item:hover .logo-img {
          filter: grayscale(0);
          opacity: 1;
        }

        .fade-sides {
          position: relative;
          filter: blur(0px);
        }

        .fade-sides::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            to right,
            rgba(30, 41, 59, 0.6) 0%,      /* Left fade */
            rgba(255, 255, 255, 0) 10%,       /* Clear middle start */
            rgba(255, 255, 255, 0) 90%,       /* Clear middle end */
           rgba(30, 41, 59, 0.6) 100%     /* Right fade */
             
          );
          backdrop-filter: blur(6px);
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-200px * 7));
          }
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          h1 {
            font-size: 2.2rem;
          }

          .subtitle {
            font-size: 1rem;
          }

          .logo-slide {
            width: 150px;
            height: 100px;
          }

          .slider-track {
            width: calc(150px * 14);
            animation-duration: 20s;
          }

          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(calc(-150px * 7));
            }
          }

          .controls {
            flex-wrap: wrap;
          }
        }

        @media (max-width: 480px) {
          h1 {
            font-size: 1.8rem;
          }

          .logo-slide {
            width: 120px;
            height: 90px;
          }

          .slider-track {
            width: calc(120px * 14);
          }

          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(calc(-120px * 7));
            }
          }
        }
      `}</style>
    </>
  );
}
