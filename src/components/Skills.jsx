import { Container, Row, Col, Card } from 'react-bootstrap';
const skillSections = [
  {
    title: "Computer Skills",
    skills: [
      { name: "HTML & CSS", level: 90 },
      { name: "Bootstrap & Wordpress", level: 80 },
      { name: "React", level: 75 },
      { name: "Java", level: 70 },
      { name: "JavaScript", level: 85 },
      { name: "Excel", level: 65 },
      { name: "Word", level: 65 },
      { name: "Powerpoint", level: 65 },
    ],
  },
  {
    title: "Languages Skills",
    skills: [
      { name: "Japanese", level: 80 },
      { name: "English", level: 75 },
      { name: "Nepali", level: 90 },
      { name: "Hindi", level: 85 },
      
    ],
  },
  {
    title: "Tools Skills",
    skills: [
      { name: "Visual studio code", level: 80 },
      { name: "Eclipse", level: 75 },
      { name: "Outlook", level: 90 },
      { name: "IntelliJ IDEA", level: 85 },
      
    ],
  },
];
import SkillCard from "./SkillCard";

export default function Skills() {
  return (
    <Container>
    <div className="skills-wrapper  section-padding ">
      <Container>
         <h2 className="section-title">Skills</h2>
      {skillSections.map((section, index) => (
        <SkillCard 
          key={index}
          title={section.title}
          skills={section.skills}
        />
      ))}
     </Container>
    </div>
   </Container>
  );
}
