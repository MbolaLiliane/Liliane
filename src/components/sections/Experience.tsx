
import { BriefcaseBusiness, Sparkles } from "lucide-react";
import "./Experience.css";
import heroPhoto from "../../assets/images/me.jpeg";

const experiences = [
  {
    date: "Nov 2025 – Present",
    company: "Innovatiana",
    position: "QA / Data Quality Reviewer",
    description: "Review and quality control of annotated data.",
  },
  {
    date: "Mar 2025 – Present",
    company: "Isahit",
    position: "Freelance HITer",
    description:
      "Image annotation, invoice validation, document verification.",
  },
  {
    date: "2025 – Present",
    company: "Freelance Web Development",
    position: "",
    description: "Website creation and web application development.",
  },
  {
    date: "2020 – 2024",
    company: "IT University",
    position: "",
    description: "Student in computer science",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="experience">

      <div className="experience-content">

        <div className="experience-heading">
          <BriefcaseBusiness size={42} strokeWidth={1.7} />

          <div>
            <h2>My Experience</h2>
            <p>My professional journey and freelance missions.</p>
          </div>

          <Sparkles className="experience-sparkle" size={25} />
        </div>

        <div className="experience-timeline">
          {experiences.map((item) => (
            <div className="experience-item" key={item.company}>

              <div className="timeline-marker">
                <span />
              </div>

              <div className="experience-date">
                {item.date}
              </div>

              <div className="experience-details">
                <h3>{item.company}</h3>

                {item.position && (
                  <h4>{item.position}</h4>
                )}

                <p>{item.description}</p>
              </div>

            </div>
          ))}
        </div>

      </div>

      <div className="experience-decoration">
        <img
          src={heroPhoto}
          alt="My workspace"
          className="experience-image"
        />

        <div className="experience-note">
          <span>Build</span>
          <span>Learn</span>
          <span>Grow ♡</span>
        </div>

        <span className="experience-heart">✦</span>
        <span className="experience-bow">✦</span>
        <span className="experience-star">✦</span>
      </div>

    </section>
  );
};

export default Experience;
