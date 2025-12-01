import { t } from "i18next";
import { Container, Row, Col, Card } from "react-bootstrap";
const AboutIntro = () => {
  return (
    <Container>
      {/* !-- right: about content --*/}
      <section class="about-card" aria-label="About me">
        <h2 id="about-heading">{t("section.intro")}</h2>
        <p class="intro">
         {t("introduction.para1")}
          <br />
          {t("introduction.para2")}
          <br />
          <br />{t("introduction.para3")}
        </p>
      </section>
    </Container>
  );
};
export default AboutIntro;
