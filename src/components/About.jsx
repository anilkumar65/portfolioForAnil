import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import AboutImgSection from './AbooutImgSection';
import AboutIntro from './AboutIntro';
import Education from './Education';
import Skills from './Skills';
import WorkExperience from './WorkExperience';
import { t } from 'i18next';

const About = () => {
  return (
    <>
    <Container>
   <center> <h2 >{t("sectionName.about")}</h2>
    <section id="about" className="section-padding about-wrap" >
     <AboutImgSection></AboutImgSection>
      <AboutIntro></AboutIntro>
      
    </section>
    </center>
    </Container>
    <Education></Education>
    <Container>
      <Skills></Skills>
      </Container>
      <WorkExperience></WorkExperience>
      </>
  );
};

export default About;