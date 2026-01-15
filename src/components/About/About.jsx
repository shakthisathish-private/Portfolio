import React from "react";
import "animate.css";
import "./About.css";

import TextTransition, { presets } from "react-text-transition";

const TEXTS = ["React JS", "Node JS", "Nest JS", "TypeScript"];

const About = () => {
  const [index, setIndex] = React.useState(0);

  // React.useEffect(() => {
  //   const intervalId = setInterval(() => setIndex((prev) => prev + 1), 3000);
  //   return () => clearInterval(intervalId);
  // }, []);

  React.useEffect(() => {
    let intervalId;

    const start = () => {
      intervalId = setInterval(() => {
        setIndex((prev) => prev + 1);
      }, 2000);
    };

    const stop = () => {
      if (intervalId) clearInterval(intervalId);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        stop();
      } else {
        stop();
        start();
      }
    };

    start();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stop();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <section
      id="about"
      className="py-20 relative h-screen flex items-center justify-center"
    >
      <div className="flex justify-center relative sm:my-5 md:my-16 z-10">
        <div className="flex flex-col items-center justify-center">
          {/* Slogan */}
          <div className="font-bold text-center text-[40px] md:text-5xl lg:text-6xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
              <span className="about-1 animate__animated animate__zoomInDown">
                From
              </span>
              <span className="about-2 animate__animated animate__zoomInDown animate__delay-1s">
                {" "}
                Concept
              </span>
              <span className="about-3 animate__animated animate__zoomInDown animate__delay-2s">
                {" "}
                to Code,
              </span>
              <span className="text-[#8245ec]"> Seamlessly</span>
            </h1>
          </div>

          {/* Description with Text Transition */}
          <div className="text-center md:tracking-wider mb-4 mt-4 text-sm md:text-sm sm:w-[70%]">
            <h3 className="text-white text-sm sm:text-base md:text-lg mb-4 leading-relaxed">
              Discover my work as a software engineer skilled in{" "}
              <span className="inline-block text-[#8245ec] font-semibold mx-2">
                <TextTransition springConfig={presets.wobbly}>
                  {TEXTS[index % TEXTS.length]}
                </TextTransition>
              </span>
              focused on building modern, clean, and visually engaging web
              experiences.
            </h3>
          </div>

          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/1Uj_KHLx6JJzPWs56lXI3QyEN3VyKmf-T/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-lg mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
            style={{
              boxShadow: "0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec",
            }}
          >
            Take a Look
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
