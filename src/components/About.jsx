import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import AboutImgSection from './AbooutImgSection';
import AboutIntro from './AboutIntro';
import Education from './Education';
import Skills from './Skills';
import WorkExperience from './WorkExperience';

const About = () => {
  return (
    <>
    <Container>
   <center> <h2 >About</h2>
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