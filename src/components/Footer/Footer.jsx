import React from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  // Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <footer className="text-white ">
        <div className="container mx-auto text-center">
          {/* Name / Logo */}

          {/* Navigation Links - Responsive */}
          {/* <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "projects" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-purple-500 text-sm sm:text-base my-1"
            >
              {item.name}
            </button>
          ))}
        </nav> */}

          {/* Social Media Icons - Responsive */}
          <div className="flex flex-wrap justify-center space-x-4 mt-6">
            {[
              {
                icon: <FaGithub />,
                link: "https://github.com/Shakthi-Sathish",
              },
              {
                icon: <MdEmail />,
                link: "mailto:shakthisathish.developer@gmail.com",
              },
              {
                icon: <FaLinkedin />,
                link: "https://www.linkedin.com/in/sathish-proffesional",
              },
              // {
              //   icon: <FaInstagram />,
              //   link: "https://www.instagram.com/coding_.master/",
              // },
            ].map((item, index) => (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl hover:text-purple-500 transition-transform hover:scale-110"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright Text */}
        <div className="flex justify-center md:justify-end lg:pr-16">
          <p className="text-sm font-bold text-white-200 mt-6">
            © {new Date().getFullYear()}{" "}
            <span className="text-sm text-purple-500">Sathish </span>. Crafted
            By Myself!
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
