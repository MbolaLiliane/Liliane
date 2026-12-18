
import { useEffect, useState } from "react";

import {
  Home,
  BriefcaseBusiness,
  Gift,
  Heart,
  Moon,
  Mail,
} from "lucide-react";

const navigation = [
  { label: "Home", icon: Home, href: "#home" },
  { label: "Experience", icon: BriefcaseBusiness, href: "#experience" },
  { label: "Projects", icon: Gift, href: "#projects" },
  { label: "Skills", icon: Heart, href: "#skills" },
  { label: "Contact", icon: Moon, href: "#contact" },
];

const Sidebar = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.href.substring(1)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <aside className="sidebar">

      <nav className="sidebar-nav">
        {navigation.map((item) => {
          const Icon = item.icon;
          const sectionId = item.href.substring(1);

          return (
            <a
              key={item.label}
              href={item.href}
              className={`nav-item ${
                activeSection === sectionId ? "active" : ""
              }`}
              onClick={() => setActiveSection(sectionId)}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="social-links">
          <a href="mailto:">
            <Mail size={20} />
          </a>
        </div>

        <p>Dream · Create </p>
      </div>

    </aside>
  );
};

export default Sidebar;
