import React from "react";
import { Container, Row, Col, Card,  } from "react-bootstrap";
import { t } from 'i18next';
import { useTranslation } from "react-i18next";

const Education = () => {
const { t } = useTranslation();

const education = t('education.educationDatas', { returnObjects: true }); 

const certifications = t('education.certifications', { returnObjects: true });  

  

  return (
    <Container>
    <section id="education" className="section-padding ">
     
        <h2 className="section-title">{t("education.sectionTitle")}</h2>
        {/* -- EDUCATION -- */}
        {education.map((edu,index )=> (
     <Col lg={8} className="mx-auto" key={index}>
        <div class="timeline-2 show-card">
          <div class="entry">
            <h3>{edu.schoolName}</h3>
            <h5>{edu.school}</h5>
            <small>{edu.period}</small>
            <p>
              {edu.description}
            </p>
            {/* <div className="mb-3 text-color">
                      <strong>関連科目:</strong>
                      <div className="mt-1 text-color">
                        {edu.courses.map((course, idx) => (
                          <Badge 
                            key={idx} 
                            bg="outline-primary" 
                            className="me-1 mb-1"
                            style={{ 
                              border: '1px solid #3a608fff',
                              background: 'transparent'
                            }}
                          >
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </div> */}
          </div>

        
        </div>
       </Col>
       ))}
        {/* 資格・認定セクション */}
      <Row>
          <Col lg={8} className="mx-auto show-card">
            <h3 className="h4 mb-4 text-color">{t("education.sectionTitle2")}</h3>
            <Row>
              {certifications.map((cert) => (
                <Col md={6} key={cert.id} className="mb-3">
                  <Card className="h-100 border-0 shadow-sm"style={{background:"linear-gradient(180deg, rgba(255,255,255,0.02), transparent)"}}>
                    <Card.Body>
                      <h5 className="text-color h6 mb-2">{cert.name}</h5>
                      <p className="text-color small mb-1">{cert.date}</p>
                      <p className="text-color small mb-0">
                        SCORE: {cert.credentialId}
                      </p>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      
    </section>

  </Container>
  );
};

export default Education;
