import { useEffect, useState } from "react";

export default function MouseFollower() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const handleMove = (e) => setPosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  useEffect(() => {
    const selector = "a, button, [role='button'], input, textarea, select, .tech-icon, .tech-stack-header div, .timeline-tag, .nav-links li, .logo";
    const on = () => setHovering(true);
    const off = () => setHovering(false);

    const attach = () => {
      document.querySelectorAll(selector).forEach((el) => {
        el.addEventListener("mouseenter", on);
        el.addEventListener("mouseleave", off);
      });
    };

    attach();
    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  const base = {
    position: "fixed",
    left: 0,
    top: 0,
    pointerEvents: "none",
    zIndex: 99999,
    transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
    transition: "transform 1s cubic-bezier(0.1, 0.76, 0.55, 0.94)",
  };

  return (
    <div className="mouse-follower" style={base}>
      {/* circle */}
      <div style={{
        position: "absolute",
        width: "30px",
        height: "30px",
        border: "2px solid #FF4928",
        backgroundColor: "#ff482839",
        borderRadius: "50%",
        transform: "translate(-50%, -50%)",
        opacity: hovering ? 0 : 1,
        scale: hovering ? "0.4" : "1",
        transition: "opacity 0.25s ease, scale 0.25s ease",
      }} />

      {/* cloud blob */}
      <div style={{
        position: "absolute",
        width: "60px",
        height: "40px",
        borderRadius: "50%",
        background: "radial-gradient(ellipse at center, rgba(255,73,40,0.18) 0%, rgba(255,73,40,0.06) 55%, transparent 75%)",
        filter: "blur(8px)",
        transform: "translate(-50%, -50%)",
        opacity: hovering ? 1 : 0,
        scale: hovering ? "1" : "0.3",
        transition: "opacity 0.3s ease, scale 0.3s ease",
      }} />
    </div>
  );
}
