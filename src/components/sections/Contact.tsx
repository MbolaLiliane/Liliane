
import {
  Mail,
  //Linkedin,
  //Github,
  Send,
  MapPin,
  Heart,
} from "lucide-react";

import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-content">

        <div className="contact-heading">
          {/*<span>LET'S CONNECT</span>*/}
          <h2>Get in Touch</h2>
          {/*<p>
            Have a project in mind or looking for a collaboration?
            I'd love to hear from you!
          </p>*/}
        </div>

        <div className="contact-container">

          {/* LEFT SIDE */}
          <div className="contact-info">
            <h3>Let's work together!</h3>

            <p>
              I'm always open to new opportunities, freelance
              projects and meaningful collaborations.
              Feel free to reach out!
            </p>

            <div className="contact-details">
              <div className="contact-detail">
                <div className="contact-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <span>Email</span>
                  <a href="mailto:mbola.liliane@gmail.com">
                    mbola.liliane@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <span>Location</span>
                  <p>Madagascar</p>
                </div>
              </div>
            </div>

            {/*<h4>Find me on</h4>

            {/*<div className="contact-socials">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                {/*<Github size={20} />
              </a>
            </div>*/}
          </div>

          {/* RIGHT SIDE */}
          <form
            className="contact-form"
            action="https://formsubmit.co/mbola.liliane@gmail.com"
            method="POST"
          >
            <input
              type="hidden"
              name="_subject"
              value="New message from portfolio"
            />

            <input
              type="hidden"
              name="_captcha"
              value="true"
            />

            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="What is this about?"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Write your message here..."
                rows={5}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message
              <Send size={16} />
            </button>
          </form>

        </div>

        <footer className="contact-footer">
          <p>
            Made with <Heart size={13} fill="currentColor" /> by me
          </p>
          <span>© 2026 All rights reserved.</span>
        </footer>

      </div>
    </section>
  );
}

export default Contact;
