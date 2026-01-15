import "./skills.css";
import centerImage from "../../assets/tech_logo/mern.png";
import sql from "../../assets/tech_logo/my-sql.png";
import mongodb from "../../assets/tech_logo/mongodb.png";
import materialui from "../../assets/tech_logo/materialui.png";
import nest from "../../assets/tech_logo/nest.png";
const Skills = () => {
  let icons = [
    // { icon: "fab fa-react", class: "react" },
    // { icon: "fab fa-node-js", class: "node" },
    { icon: "fab fa-js", class: "js" },
    { icon: "fab fa-html5", class: "html" },
    { icon: "fab fa-css3-alt", class: "css" },
    { image: materialui, class: "materialui" },
    { icon: "fab fa-github", class: "github" },
    { icon: "fab fa-bootstrap", class: "bootstrap" },
    { image: sql, class: "sql" },
    // { image: mongodb, class: "mongodb" },
    { image: nest, class: "nest" },
  ];

  const OrbitSkills = () => {
    const total = icons.length;

    return (
      <div className="orbit-wrapper mt-15">
        <div className="orbit-container">
          <div className="center-icon">
            <img
              src={centerImage}
              alt="Center Skill"
              className="center-image"
            />
          </div>

          <div className="orbit">
            {icons.map((item, i) => (
              <div
                key={i}
                className={`orbiting-icon ${item.class}`}
                style={{
                  transform: `rotate(${
                    (360 / total) * i
                  }deg) translateX(var(--orbit-radius))`,
                }}
              >
                <div className="skill-image-circle">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.class}
                    className="orbit-skill-image"
                  />
                ) : (
                  <i className={item.icon}></i>
                )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="skills"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient clip-path-custom"
    >
      {/* Section Title */}
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">SKILLS</h2>
        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-2"></div>
      </div>

      {/* Orbit Skills */}
      {<OrbitSkills />}
    </section>
  );
};

export default Skills;
