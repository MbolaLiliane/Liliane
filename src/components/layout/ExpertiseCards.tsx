
import {
  Code2,
  ChartNoAxesColumn,
  BriefcaseBusiness,
  Languages,
} from "lucide-react";

const expertise = [
  {
    title: "Web Development",
    subtitle: "(React, Java, WordPress,...)",
    icon: Code2,
  },
  {
    title: "Data Processing",
    subtitle: "(QA, Annotation)",
    icon: ChartNoAxesColumn,
  },
  {
    title: "Back Office Agent",
    subtitle: "(Document Verification)",
    icon: BriefcaseBusiness,
  },
  {
    title: "Languages",
    subtitle: "MG · FR · EN",
    icon: Languages,
  },
];

const ExpertiseCards = () => {
  return (
    <div className="expertise-grid">
      {expertise.map((item) => {
        const Icon = item.icon;

        return (
          <div className="expertise-card" key={item.title}>
            <Icon size={18} strokeWidth={1.7} />

            <div className="expertise-text">
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ExpertiseCards;
