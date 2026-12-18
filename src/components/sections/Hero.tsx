
import { ArrowRight } from "lucide-react";
import heroPhoto from "../../assets/images/setup.jpg";
import ExpertiseCards from "../layout/ExpertiseCards";

const Hero = () => {
  return (
    <section id="home" className="hero">

      <div className="hero-top">
        {/*<div className="theme-icons">
          <Sun size={22} />
          <Moon size={20} />
        </div>*/}

        <a href="#contact" className="talk-button">
          Let's Talk
        </a>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <p className="hello">Introduction</p>

          {/*<h1>
            Mbolatiana Liliane
            <span>Andrianasolonavalona</span>
          </h1>*/}

          {/*<div className="underline-decoration" />*/}

          <p className="hero-role">
            Freelancer <span>•</span> Web Developer <span>•</span> Data Enthusiast
          </p>

          <p className="hero-description">            
            Hi, I'm Liliane, a freelance web developer and digital services professional passionate about technology, problem-solving, and creating meaningful digital experiences.
            <br />
            I combine technical skills, attention to detail, and adaptability to deliver practical solutions that help businesses grow.
          </p>

          <p><ExpertiseCards /></p>
          <br />

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work <ArrowRight size={17} />
            </a>

            {/*<a href="#about" className="secondary-button">
              About Me
            </a>*/}
          </div>
        </div>

        {/*<div className="hero-image-placeholder">
          <span>🎀</span>
          <p>Your photo composition goes here</p>
        </div>*/}
        <div className="hero-image-container">
          <img
            src={heroPhoto}
            alt="My creative workspace"
            className="hero-photo"
          />
        </div>
      </div>

      <span className="decoration star-one">✦</span>
      <span className="decoration star-two">✧</span>
      <span className="decoration heart-one">✦</span>

    </section>
  );
};

export default Hero;
