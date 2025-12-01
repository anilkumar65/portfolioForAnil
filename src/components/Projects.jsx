import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { useTranslation } from "react-i18next";


const Projects = () => {
  const { t } = useTranslation();
  const projectsData = t('projectsData.projects', { returnObjects: true });

  return (
    <section id="projects" className="section-padding ">
      <Container>
        <h2 className="section-title">{t("projectsData.sectionTitle")}</h2>
        <Row>
          {projectsData.map(project => (
            <Col lg={4} md={6} className="mb-4" key={project.id}>
              <Card className="h-100 shadow border-0 project-card">
                <Card.Body className="d-flex flex-column">
                  <div 
                    className="project-image mb-3 text-center"
                    style={{ fontSize: '60px' }}
                  >
                    {project.image}
                  </div>
                  <Card.Title className="text-primary">
                    {project.title}
                  </Card.Title>
                  <Card.Text className="flex-grow-1">
                    {project.description}
                  </Card.Text>
                  <div className="mb-3">
                    {project.technologies.map((tech, index) => (
                      <Badge 
                        key={index} 
                        bg="secondary" 
                        className="me-1 mb-1"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-auto">
                    <Button 
                      variant="primary" 
                      size="sm" 
                      className="me-2"
                      href={project.liveLink}
                    >
                      Live Demo
                    </Button>
                    <Button 
                      variant="outline-primary" 
                      size="sm"
                      href={project.githubLink}
                    >
                      GitHub
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;