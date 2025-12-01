import { Container, Row, Col, Card } from 'react-bootstrap';
import { useTranslation } from "react-i18next";

import SkillCard from "./SkillCard";

export default function Skills() {
const { t } = useTranslation();
const skillSections = t('skillSections.skillSection', { returnObjects: true }); 
  return (
    <Container>
    <div className="skills-wrapper  section-padding ">
      <Container>
         <h2 className="section-title">{t("skillSections.sectionTitle")}</h2>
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
