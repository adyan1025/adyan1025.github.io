import { FaCloud, FaGithub, FaEnvelope, FaLinkedin, FaYoutube, FaDiscord, FaTwitter } from "react-icons/fa";
import "../styling/Contact.css";

const socials = [
  { icon: FaEnvelope, href: "mailto:ac@adyan.dev" },
  { icon: FaGithub,   href: "https://github.com/adyan1025" },
  { icon: FaLinkedin, href: "https://linkedin.com/in/adyan-chowdhury" },
  { icon: FaYoutube,  href: "https://youtube.com/@adyan1025" },
  { icon: FaDiscord,  href: "https://discord.com/users/adyan2510" },
  { icon: FaTwitter,  href: "https://twitter.com/adyan_irl" },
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
