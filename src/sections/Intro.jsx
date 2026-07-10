import '../styling/Intro.css'
import AdyanPhoto from '../assets/landing-pic.png'
import RedUnderline from '../assets/red-underline.png'
import {
  FaGithub,
  FaEnvelope,
  FaLinkedin,
  FaYoutube,
  FaDiscord,
  FaTwitter,
  FaDownload,
} from "react-icons/fa";

const socials = [
  { icon: FaGithub,   href: "https://github.com/adyan1025" },
  { icon: FaEnvelope, href: "mailto:placeholder@email.com" },
  { icon: FaLinkedin, href: "https://linkedin.com/in/placeholder" },
  { icon: FaYoutube,  href: "https://youtube.com/@placeholder" },
  { icon: FaDiscord,  href: "https://discord.com/users/placeholder" },
  { icon: FaTwitter,  href: "https://twitter.com/placeholder" },
];

function Intro() {
    return(
        <>
            <div id="home" className="intro">
                <div className='intro-text'>
                    <header>
                        <div className='h1-with-underline'>
                            <h1>adyan chowdhury</h1>
                            <img src={RedUnderline} alt="Red Underline" />
                        </div>
                        <h2>computer science • undergrad student • cloud engineer</h2>
                    </header>
                    <h3>I am a current 4th year undergraduate student studying at Temple University majoring in computer science and minoring in data science. My work included full-stack application, dev-ops, machine learning, artificial intelligence, and cloud infrastructure.</h3>
                </div>
                <div className='intro-image'>
                    <img src={AdyanPhoto} alt="Adyan Chowdhury" />
                </div>
            </div>
            <div className="intro-actions">
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="intro-resume-btn">
                    <FaDownload className="intro-resume-icon" />
                    resume
                </a>
                <div className='socials'>
                    {socials.map(({ icon: Icon, href }) => (
                        <a
                            key={href}
                            href={href}
                            target={href.startsWith("mailto") ? undefined : "_blank"}
                            rel="noopener noreferrer"
                            className="intro-social-link"
                        >
                            <Icon />
                        </a>
                    ))}
                </div>
            </div>
        </>
    );
}
export default Intro;