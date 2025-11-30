import { useEffect, useRef, useState } from "react";

export default function SkillCard({ title, skills }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  // Intersection Observer triggers animation when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="skill-card" ref={ref}>
      <strong className="skill-title">{title}</strong>

      <div className="skills-grid">
        {skills.map((skill, idx) => (
          <div className="skill-item" key={idx}>
            <h4>{skill.name}</h4>

            <div className="bar">
              <span style={{ width: visible ? `${skill.level}%` : "0%" }}></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
