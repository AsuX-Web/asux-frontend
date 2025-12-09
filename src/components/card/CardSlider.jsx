"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const ServiceCard = () => {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef(null);

  const cards = [
    {
      id: 1,
      title: "Product Strategy",
      description:
        "Developing comprehensive product strategies aligned with business goals and market opportunities.",
      icon: "💡",
      color: "#FF6B8B",
      bgColor: "#FFF0F3",
    },
    {
      id: 2,
      title: "User Research",
      description:
        "Conducting in-depth user research to understand needs, pain points, and behaviors.",
      icon: "🔍",
      color: "#4ECDC4",
      bgColor: "#F0FFFE",
    },
    {
      id: 3,
      title: "UI/UX Design",
      description:
        "Creating intuitive and engaging user interfaces with seamless user experiences.",
      icon: "🎨",
      color: "#45B7D1",
      bgColor: "#F0F9FF",
    },
    {
      id: 4,
      title: "Prototyping",
      description:
        "Building interactive prototypes to test concepts and gather user feedback.",
      icon: "🧩",
      color: "#96CEB4",
      bgColor: "#F4FFF9",
    },
    {
      id: 5,
      title: "Development",
      description:
        "Turning designs into functional products with clean, efficient code.",
      icon: "⚙️",
      color: "#FFEAA7",
      bgColor: "#FFFDF0",
    },
  ];

  const nextCard = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % cards.length);
  };

  const prevCard = () => {
    setActiveIndex(
      (prevIndex) => (prevIndex - 1 + cards.length) % cards.length
    );
  };

  const goToCard = (index) => {
    setActiveIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        nextCard();
      }, 3000);
    } else {
      clearInterval(autoPlayRef.current);
    }

    return () => {
      clearInterval(autoPlayRef.current);
    };
  }, [isAutoPlaying, cards.length]);

  // Calculate positions for 3D effect
  const getCardPosition = (index) => {
    const total = cards.length;
    const relativeIndex = (index - activeIndex + total) % total;

    if (relativeIndex === 0)
      return { translateX: 0, translateZ: 0, scale: 1, opacity: 1 };
    if (relativeIndex === 1 || relativeIndex === total - 1) {
      const isRight = relativeIndex === 1;
      return {
        translateX: isRight ? 180 : -180,
        translateZ: -50,
        scale: 0.85,
        opacity: 0.8,
      };
    }
    if (relativeIndex === 2 || relativeIndex === total - 2) {
      const isRight = relativeIndex === 2;
      return {
        translateX: isRight ? 320 : -320,
        translateZ: -100,
        scale: 0.7,
        opacity: 0.6,
      };
    }

    return { translateX: 0, translateZ: -150, scale: 0.5, opacity: 0 };
  };

  return (
    <section className="py-10 lg:py-20 relative overflow-hidden bg-transparent">
      {/* <!-- Effect 3: Floating Rings --> */}
      {/* <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] border-[3px] border-[#3B82F6] opacity-[0.1] rounded-full blur-[1px] -translate-x-1/3 -translate-y-1/3 animate-spin-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] border-[2px] border-[#2DD4BF] opacity-[0.15] rounded-full blur-[1px] translate-x-1/4 translate-y-1/4 animate-spin-slow-reverse"></div>
        <div className="absolute top-1/2 left-1/2 w-[350px] h-[350px] border border-[#3B82F6] opacity-[0.08] rounded-full -translate-x-1/2 -translate-y-1/2 animate-spin-slow"></div>
      </div> */}
      <div className="absolute inset-0 bg-[#3B82F6]/120"></div>{" "}
      {/*  bg-[#3B82F6]/10 Overlay to enhance contrast */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      {/* Glowing orb behind CTA */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#3B82F6] opacity-20 rounded-full blur-[120px]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header matching Hero theme */}

        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
        <div className="text-center mb-16 max-w-2xl mx-auto">
          {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2DD4BF] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2DD4BF]"></span>
            </span>
            <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">
              3D Interactive Cards
            </span>
          </div> */}

          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Our
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#2DD4BF]">
              {" "}
              Services
            </span>
          </h2>
          <p className="text-lg text-[#94A3B8]">
            A comprehensive approach to creating exceptional digital products
          </p>
        </div>
            </motion.div>
        {/* Card Slider Container */}
        <div
          className="relative w-full h-[400px] md:h-[450px] mb-5 group"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          style={{ perspective: "1000px" }}
        >
          {/* Navigation Arrows */}
          <button
            onClick={prevCard}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
            aria-label="Previous card"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              ></path>
            </svg>
          </button>

          <button
            onClick={nextCard}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
            aria-label="Next card"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              ></path>
            </svg>
          </button>

          {/* Cards Track */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div
              className="relative w-full h-full"
              style={{ transformStyle: "preserve-3d" }}
            >
              {cards.map((card, index) => {
                const position = getCardPosition(index);

                return (
                  <div
                    key={card.id}
                    className="service-card absolute w-[280px] md:w-[320px] h-[350px] md:h-[380px] bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_4px_20px_rgba(0,0,0,0.3)] border border-white/10 p-6 md:p-8 flex flex-col items-center text-center cursor-pointer transition-all duration-800 ease-custom left-1/2 top-0 -ml-[140px] md:-ml-[160px]"
                    style={{
                      transform: `translateX(${position.translateX}px) translateZ(${position.translateZ}px) scale(${position.scale})`,
                      opacity: position.opacity,
                      zIndex: cards.length - Math.abs(index - activeIndex),
                      transition:
                        "transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                      backfaceVisibility: "hidden",
                    }}
                    onClick={() => goToCard(index)}
                  >
                    {/* Card Icon */}
                    <div
                      className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-6 md:mb-8 transition-transform duration-300"
                      style={{
                        backgroundColor: `${card.bgColor}20`,
                        color: card.color,
                        border: `2px solid ${card.color}40`,
                      }}
                    >
                      <span
                        className="text-2xl md:text-3xl"
                        style={{
                          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))",
                        }}
                      >
                        {card.icon}
                      </span>
                    </div>

                    {/* Card Title */}
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                      {card.title}
                    </h3>

                    {/* Card Description */}
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed flex-grow">
                      {card.description}
                    </p>

                    {/* Card Indicator */}
                    <div
                      className="w-10 h-1 rounded-full mt-6"
                      style={{
                        backgroundColor: card.color,
                        boxShadow: `0 0 10px ${card.color}80`,
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Indicators */}
        {/* <div className="flex justify-center items-center gap-3 mb-8">
          {cards.map((card, index) => (
            <button
              key={card.id}
              onClick={() => goToCard(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 focus:ring-offset-[#0f172a] ${
                index === activeIndex ? 'scale-125' : 'hover:scale-110'
              }`}
              style={{ backgroundColor: index === activeIndex ? card.color : '#475569' }}
              aria-label={`Go to card ${index + 1}`}
            />
          ))}
        </div> */}

        {/* Auto-play Toggle */}
        {/* <div className="flex justify-center mb-8">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
          >
            {isAutoPlaying ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Pause Auto-Slide
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Play Auto-Slide
              </>
            )}
          </button>
        </div> */}

        {/* Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-white/10 max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-2 text-gray-400 text-sm md:text-base">
            <svg
              className="w-5 h-5 text-[#2DD4BF]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            <span>Click on any card or indicator to navigate</span>
          </div>

          <div className="flex items-center text-lg font-semibold">
            <span className="text-[#2DD4BF]">{activeIndex + 1}</span>
            <span className="text-gray-500 mx-1">/</span>
            <span className="text-gray-300">{cards.length}</span>
          </div>
        </div>
      </div>
      {/* Background Effects matching Hero  */}
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-10"></div>
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-[#3B82F6] opacity-[0.03] rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-[#2DD4BF] opacity-[0.03] rounded-full blur-[100px]"></div>
    </section>
  );
};

export default ServiceCard;
