import { FaCloud, FaGithub, FaEnvelope, FaLinkedin, FaYoutube, FaDiscord, FaTwitter } from "react-icons/fa";
import "../styling/Contact.css";

const socials = [
  { icon: FaGithub,   href: "https://github.com/adyan1025" },
  { icon: FaEnvelope, href: "mailto:placeholder@email.com" },
  { icon: FaLinkedin, href: "https://linkedin.com/in/placeholder" },
  { icon: FaYoutube,  href: "https://youtube.com/@placeholder" },
  { icon: FaDiscord,  href: "https://discord.com/users/placeholder" },
  { icon: FaTwitter,  href: "https://twitter.com/placeholder" },
];

function Contact() {
  return (
    <footer id="contact" className="contact-footer">
      <div className="contact-logo">
        <FaCloud />
        <span>adyan chowdhury</span>
      </div>

      <div className="contact-icons">
        {socials.map(({ icon: Icon, href }) => (
          <a
            key={href}
            href={href}
            target={href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="contact-icon-link"
          >
            <Icon />
          </a>
        ))}
      </div>
    </footer>
  );
}

export default Contact;
