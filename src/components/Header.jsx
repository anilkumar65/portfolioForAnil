
import { Navbar, Nav, Container } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation } from 'react-i18next';

const Header = () => {
  
  const { t } = useTranslation();
  
  
    const [activeSection, setActiveSection] = useState('home');
  
    useEffect(() => {
      const handleScroll = () => {
        const sections = ['home', 'about', 'projects','contact' ];
        const current = sections.find(section => {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            return rect.top <= 100 && rect.bottom >= 100;
          }
          return false;
        });
        if (current) {
          setActiveSection(current);
        }
      };
  
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);
  
    return (
      <>
      <Navbar bg="white" expand="lg" fixed="top" className="shadow-sm">
        <Container>
          <Navbar.Brand href="#home" className="fw-bold text-primary">
            {t("projectTitle")}
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link 
                href="#home" 
                className={activeSection === 'home' ? 'active fw-bold' : ''}
              >
                {t("sectionName.home")}
              </Nav.Link>
              <Nav.Link 
                href="#about" 
                className={activeSection === 'about' ? 'active fw-bold' : ''}
              >
                {t("sectionName.about")}
              </Nav.Link>
              <Nav.Link 
                href="#projects" 
                className={activeSection === 'projects' ? 'active fw-bold' : ''}
              >
                {t("sectionName.project")}
              </Nav.Link>
              <Nav.Link 
                href="#contact" 
                className={activeSection === 'contact' ? 'active fw-bold' : ''}
              >
                {t("sectionName.contact")}
               </Nav.Link>
               <LanguageSwitcher></LanguageSwitcher>
            </Nav>
          </Navbar.Collapse>
          
        </Container>
        
      </Navbar>
     
      </>
    );
  
};

export default Header;