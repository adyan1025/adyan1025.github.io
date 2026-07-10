import { useState, useRef, useEffect } from "react";
import { FaCloud, FaBars } from "react-icons/fa";
import "../styling/Navbar.css";

function Navbar() {
    const [active, setActive] = useState("home");
    const [underlineStyle, setUnderlineStyle] = useState({});
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const isNavigating = useRef(false);

    const refs = {
        home: useRef(null),
        experience: useRef(null),
        projects: useRef(null),
        resume: useRef(null),
        contact: useRef(null),
    };

    useEffect(() => {
        const element = refs[active].current;
        if (element) {
            setUnderlineStyle({
                width: `${element.offsetWidth}px`,
                left: `${element.offsetLeft}px`,
            });
        }
    }, [active]);

    useEffect(() => {
        const sections = [
            { id: "experience", name: "experience" },
            { id: "projects", name: "projects" },
            { id: "contact", name: "contact" },
        ];

        const observers = sections.map(({ id, name }) => {
            const el = document.getElementById(id);
            if (!el) return null;
            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting && !isNavigating.current) {
                        setActive(name);
                    }
                },
                { threshold: 0.3 }
            );
            observer.observe(el);
            return observer;
        });

        const topObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !isNavigating.current) setActive("home");
            },
            { threshold: 0.5 }
        );
        const introEl = document.getElementById("home");
        if (introEl) topObserver.observe(introEl);

        return () => {
            observers.forEach((obs) => obs?.disconnect());
            topObserver.disconnect();
        };
    }, []);

    const handleNavClick = (section) => {
        setActive(section);
        setMobileMenuOpen(false);
        isNavigating.current = true;
        setTimeout(() => { isNavigating.current = false; }, 1000);
    };

    return (
        <nav>
            <div className="logo" style={{ cursor: "pointer" }} onClick={() => { handleNavClick("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                <FaCloud />
                <h3>adyan chowdhury</h3>
            </div>
            <div className="hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                <FaBars />
            </div>

            <ul className={`nav-links ${mobileMenuOpen ? "open" : ""}`}>
                <li
                    ref={refs.home}
                    className={active === "home" ? "active" : "inactive"}
                    onClick={() => {
                        handleNavClick("home");
                        window.scrollTo({
                            top: 0,
                            behavior: "smooth",
                        });
                    }}
                >
                    <h3>home</h3>
                </li>

                <li
                    ref={refs.experience}
                    className={active === "experience" ? "active" : "inactive"}
                    onClick={() => {
                        handleNavClick("experience");
                        document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
                    }}
                >
                    <h3>experience</h3>
                </li>

                <li
                    ref={refs.projects}
                    className={active === "projects" ? "active" : "inactive"}
                    onClick={() => {
                        handleNavClick("projects");
                        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                    }}
                >
                    <h3>projects</h3>
                </li>

                <li
                    ref={refs.contact}
                    className={active === "contact" ? "active" : "inactive"}
                    onClick={() => {
                        handleNavClick("contact");
                        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                >
                    <h3>contact</h3>
                </li>

                <div className="underline" style={underlineStyle}></div>
            </ul>
        </nav>
    );
}

export default Navbar;