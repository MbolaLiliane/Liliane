
import {
  Code2,
  ScanSearch,
  FileCheck,
  BriefcaseBusiness,
} from "lucide-react";

import "./Skills.css";

const skillCategories = [
  {
    title: "Web Development",
    subtitle: "Programming & Website Development",
    icon: Code2,
    description:
      "Building and customizing websites and web applications.",
    skills: [
      "Java",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "React.js",
      "Spring Boot",
      "Ionic",
      "PHP",
      "WordPress",
      "Elementor",
      "Kadence",
      "MySQL",
      "PostgreSQL",
    ],
  },
  {
    title: "Data Annotation & QA",
    subtitle: "Data Labeling & Quality Control",
    icon: ScanSearch,
    description:
      "Annotating, reviewing and validating data according to project guidelines.",
    tasks: [
      "Image annotation and labeling",
      "Data classification and categorization",
      "Annotation quality review",
    ],
    tools: ["CVAT", "Label Studio", "QGIS", "Metabase"],
  },
  {
    title: "Document Processing",
    subtitle: "Document Verification & Data Extraction",
    icon: FileCheck,
    description:
      "Processing and checking documents to ensure accuracy and consistency.",
    tasks: [
      "Document verification",
      "Invoice data extraction and validation",
      "Document management",
    ],
    tools: ["Zendesk", "Google Drive", "Monday.com"],
  },
];

const professionalTools = [
  "Zendesk",
  "Google Drive",
  "Monday.com",
  "Notion",
  "Slack",
  "SharePoint",
  "Metabase",
  "CVAT",
  "Label Studio",
  "QGIS",
];

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-content">

        <div className="skills-heading">
          <h2>My Skills & Tools</h2>
          {/*<p>
            Technologies, professional skills and tools
            I have worked with.
          </p>*/}
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <div className="skill-card" key={category.title}>
                <div className="skill-card-header">
                  <div className="skill-icon">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3>{category.title}</h3>
                    <span>{category.subtitle}</span>
                  </div>
                </div>

                <p className="skill-description">
                  {category.description}
                </p>

                {category.tasks && (
                  <div className="skill-tasks">
                    <h4>What I can do</h4>

                    <ul>
                      {category.tasks.map((task) => (
                        <li key={task}>{task}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {category.skills && (
                  <div className="skill-tags">
                    {category.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                )}

                {category.tools && (
                  <div className="skill-tools">
                    <h4>Tools</h4>

                    <div className="skill-tags">
                      {category.tools.map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="professional-tools">
          <div className="tools-heading">
            <div className="tools-icon">
              <BriefcaseBusiness size={22} />
            </div>

            <div>
              <h3>Professional Tools</h3>
              <p>Platforms I have used in my daily work.</p>
            </div>
          </div>

          <div className="professional-tools-list">
            {professionalTools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;
