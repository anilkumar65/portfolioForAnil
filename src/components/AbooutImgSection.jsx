
import { Container, Row, Col, Card } from 'react-bootstrap';
import Image from '/imageA.JPG';
import { useTranslation } from 'react-i18next';

const AboutImgSection = () => {
  const { t } = useTranslation();
    return(
  <Container>

    {/* --left: profile --*/}
    <section class = "profile-card" aria-label="Profile summary">
      <div className='aboutImgCont'>
        <center>
        <div class="avatar" aria-hidden="false">
    
          <img src={Image}
               alt="Profile photo of Anil Kumar Yadav"/>
               
        </div>
        </center>

        <div>
          <div class="name">{t("fullName")}</div>
          <div class="role">{t("mainRole")}</div>
        </div>

        <div class="meta" aria-hidden="true">
        
          <div class="pill">Remote-friendly</div>
          <div class="pill">Open to hire</div>
        </div>

      </div>
    </section>
  </Container>

    )
};

export default AboutImgSection;