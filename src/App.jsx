import React from "react";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import MySelf from "./components/MySelf/MySelf";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import BlurBlob from "./components/BlurBlob";
import "animate.css";

const App = () => {
  return (
    <div className="relative w-full overflow-x-hidden bg-[#050414]">
      {/* Background Effects Wrapper */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <BlurBlob
          position={{ top: "35%", left: "20%" }}
          size={{ width: "30%", height: "40%" }}
        />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      {/* Main Content */}
      <div className="relative w-full">
        <About />
        <Skills />
        <Experience />
        <MySelf />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default App;
