import Header from './components/Header';
import './App.css'
import Hero from './components/Hero';
import About from './components/About';

import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Education from './components/Education';
import WorkExperience from './components/WorkExperience';
import { Container, Row, Col, Card } from 'react-bootstrap';
import SkillsSection from './components/Skills';
import { useTranslation } from "react-i18next";
import LanguageSwitcher from './components/LanguageSwitcher';


function App() {
  const { t } = useTranslation();


  return (
    <Container>
      <Header />
    
       
    
      <Hero/>
     
      <hr/>
      <About></About>
      <hr/>
     
     
      
      
      <Projects></Projects>
       <hr/>
      <Contact></Contact>
      <Footer></Footer>
      
    </Container>  
  
  )
}

export default App
