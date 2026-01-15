// import React, { useState } from "react";
// import { projects } from "../../constants";
// import Sathish from "../../assets/sathish-black.png";
// const MySelf = () => {
//   const [selectedProject, setSelectedProject] = useState(null);

//   const handleOpenModal = (project) => {
//     setSelectedProject(project);
//   };

//   const handleCloseModal = () => {
//     setSelectedProject(null);
//   };

//   return (
//     <section
//       id="MySelf"
//       className="py-24 px-[12vw] md:px-[7vw] lg:px-[10vw] font-sans relative"
//     >
//       {/* Section Title */}
//       <div className="text-center mb-16">
//         <span className="text-4xl font-bold text-white">The </span>
//         <span className="text-4xl font-bold text-white">Person </span>
//         <span className="text-4xl font-bold text-white">Behind</span>
//         {/* <div className="w-32 h-1 bg-purple-800 mx-auto mt-4"></div> */}
//         {/* <p className="text-gray-400 mt-4 text-lg font-semibold">
//           A showcase of the projects I have MySelfed on, highlighting my skills
//           and experience in various technologies
//         </p> */}
//       </div>

//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           width: "100%",
//           height: "100%",
//         }}
//       >
//         {/* Left Section */}

//         <div className="w-full h-full md:w-1/2 h-[250px] md:h-[450px] flex items-center  justify-center">
//           <img
//             src={Sathish}
//             alt="Sathish"
//             className="w-64 h-64  object-cover rounded-xl shadow-lg    md:w-80 md:h-80 lg:w-96 lg:h-96  "
//           />
//           {/* </div> */}
//         </div>

//         {/* Right Section */}
//         <div
//           style={{
//             flex: "1 1 50%",
//             minWidth: "300px",
//             padding: "20px",
//           }}
//         >
//           <p className="text-gray-400 mt-4 mb-2 text-md">
//             I’m <strong>Sathish</strong>, a MERN Stack Developer who builds
//             scalable, responsive web applications using <strong>MongoDB</strong>
//             , <strong>Express.js</strong>, <strong>React</strong>, and{" "}
//             <strong>Node.js</strong>. I focus on creating intuitive front-end
//             experiences, designing efficient backend systems, and optimizing
//             application performance through clean architecture and thoughtful
//             state management.
//           </p>{" "}
//           \
//           <p className="text-[#8245ec]  mb-2 text-lg ">
//             <a
//               href="https://www.linkedin.com/in/sathish-proffesional/"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               🚀 Let’s build meaningful web experiences together.
//             </a>{" "}
//           </p>
//           <p className="text-gray-400 mt-4 mb-2 text-md ">Key Skills</p>
//           <p className="text-gray-400 mt-4 mb-2 text-md ">
//             <strong>Languages & Markup:</strong> JavaScript (ES6+), TypeScript,
//             HTML5, CSS3.
//           </p>
//           <p className="text-gray-400 mt-4 mb-2 text-md ">
//             <strong>Frameworks & Libraries:</strong> React.js, Node.js, Nest.js,
//             Express.js, Redux, Bootstrap, Material UI
//           </p>
//           <p className="text-gray-400 mt-4 mb-2 text-md ">
//             <strong>Databses:</strong> PostgreSQL, MongoDB, MySQL.
//           </p>
//           <p className="text-gray-400 mt-4 mb-2 text-md ">
//             <strong>Tools & Platforms</strong> Git, GitHub, Vercel, AWS, Azure,
//             Figma, SourceTree, Postman, Twillio.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default MySelf;

import React, { useState } from "react";
import Sathish from "../../assets/sathish-black.png";

const MySelf = () => {
  return (
    <section
      id="MySelf"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[10vw] font-sans"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <span className="text-4xl font-bold text-white">The </span>
        <span className="text-4xl font-bold text-white">Person </span>
        <span className="text-4xl font-bold text-white">Behind</span>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col md:flex-row items-stretch gap-8">
        {/* Left Section */}
        <div className="md:w-1/2 flex items-center justify-center ">
          <img
            src={Sathish}
            alt="Sathish"
            className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-xl shadow-lg"
          />
        </div>

        {/* Right Section */}
        <div className="md:w-1/2 flex flex-col justify-center">
          <p className="text-gray-400 mb-4 text-md">
            I’m <strong>Sathish</strong>, a MERN Stack Developer who builds
            scalable, responsive web applications using <strong>MongoDB</strong>
            , <strong>Express.js</strong>, <strong>React</strong>, and{" "}
            <strong>Node.js</strong>. I focus on creating intuitive front-end
            experiences, designing efficient backend systems, and optimizing
            application performance through clean architecture and thoughtful
            state management.
          </p>

          <p className="text-[#8245ec] mb-4 text-lg">
            <a
              href="https://www.linkedin.com/in/sathish-proffesional/"
              target="_blank"
              rel="noopener noreferrer"
            >
              🚀 Let’s build meaningful web experiences together.
            </a>
          </p>

          <p className="text-gray-400 mb-2 text-md">Key Skills</p>

          <p className="text-gray-400 mb-2 text-md">
            <strong>Languages & Markup:</strong> JavaScript (ES6+), TypeScript,
            HTML5, CSS3
          </p>

          <p className="text-gray-400 mb-2 text-md">
            <strong>Frameworks & Libraries:</strong> React.js, Node.js, Nest.js,
            Express.js, Redux, Bootstrap, Material UI
          </p>

          <p className="text-gray-400 mb-2 text-md">
            <strong>Databases:</strong> PostgreSQL, MongoDB, MySQL
          </p>

          <p className="text-gray-400 mb-2 text-md">
            <strong>Tools & Platforms:</strong> Git, GitHub, Vercel, AWS, Azure,
            Figma, SourceTree, Postman, Twillio
          </p>
        </div>
      </div>
    </section>
  );
};

export default MySelf;
