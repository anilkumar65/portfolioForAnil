import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { useTranslation } from "react-i18next";


const WorkExperience = () => {
  const { t } = useTranslation();
  
  const workExperience = t('workExperience.workHistory', { returnObjects: true }); 
    

  

  return (
    <section id="work" className="section-padding " >
      <Container>
        <h2 className="section-title">{t("workExperience.sectionTitle")}</h2>
        
        {/* 学歴セクション */}
        <Row className="mb-4">
          <Col lg={8} className="mx-auto">
            <h3 className="h4 mb-4 text-color">{t("workExperience.subTitle")}</h3>
            <div className="timeline">
              {workExperience.map((work, index) => (
                <Card key={index} className="mb-4 border-0 shadow-sm"style={{background:"linear-gradient(180deg, rgba(255,255,255,0.02), transparent)"}}>
                  <Card.Body className="p-4">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <h4 className="text-color h5 mb-1">{work.companyName}</h4>
                        <h5 className=" h6 mb-2 text-color">{work.roleWork}</h5>
                      </div>
                      <div className="text-end text-color">
                        <Badge bg="light" text="dark" className="mb-2">
                          {work.period}
                        </Badge>
                        
                      </div>
                    </div>
                    <p className="mb-3 text-color">{work.description}</p>
                    {work.Tools && (
                      <p className="fw-bold text-primary mb-2">{work.Tools}</p>
                    )}
                    
                  </Card.Body>
                </Card>
              ))}
            </div>
          </Col>
        </Row>

      </Container>
    </section>
  );
};

export default WorkExperience;