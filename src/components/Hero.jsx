import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import Image from '/anilpro.png';

import { t } from 'i18next';
import { useTranslation } from 'react-i18next';




const Hero = ( ) => {
   const { t } = useTranslation();
  return (
    <>
    
    <section id="home" className="hero-section" style={{ 
      background:'linear-gradient(180deg, rgba(255,255,255,0.02), transparent)',
      minHeight: '100vh',
      display: 'flex',
      flexDirection:'reverse',
      alignItems: 'center',
      color: 'white'
    }}>
      
      <Container>
       
        <Row className="flex-lg align-items-center">
          
          <Col lg={6}>
            <h1 className="display-4 fw-bold mb-4"
            style={{fontSize:'36px'}}>
              {t("Greed")}<span style={{ color: '#f39c12', }}>{t("myName")}</span><span>{t("ending")}</span>
            </h1>
            <h2 className="h3 mb-4">{t("shortDiscription")}</h2>
            <p className="lead mb-4">
              {t("discription")}
            </p>
            <div className="hero-buttons">
              <Button 
                variant="warning" 
                size="lg" 
                className="me-3 mb-3"
                href="#projects"
              >
                {t("button.MyProject")}
              </Button>
              <Button 
                variant="outline-light" 
                size="lg"
                className="mb-3"
                href="#contact"
              >
               {t("button.ContactMe")}
              </Button>
            </div>
          </Col>
          <Col lg={6} className="text-center">
           
            <div 
              className="hero-image"
              // style={{
              //   width: '300px',
              //   height: '300px',
              //   borderRadius: '50%',
              //   background: 'rgba(255,255,255,0.1)',
              //   margin: '0 auto',
              //   display: 'flex',
              //   alignItems: 'center',
              //   justifyContent: 'center',
              //   fontSize: '120px',
              //   overflow:'hidden',
              // }}
            >
              <img className="my-image" src={Image}/>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
    </>
  );
};

export default Hero;