import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import classes from './FooterStyle.module.css';

const Footercomp = () => {
  return (
    <div className={classes.footerMain}>
      <Container className={classes.ContainerTop}>
        <Row className="gx-3">
          <Col xs={12} md={5} className={classes.topcontentpartOne}>
            <h3>Tempo</h3>
            <p>
              Cras fermentum odio eu feugiat lide par naso tierra. Justo eget
              nada terra videa magna derita valies darta donna mare fermentum
              iaculis eu non diam phasellus.
            </p>
            <div className={`d-flex ${classes.footlinks}`}>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer">
                <FaTwitter className={classes.linkIcon} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebookF className={classes.linkIcon} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram className={classes.linkIcon} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn className={classes.linkIcon} />
              </a>
            </div>
          </Col>

          <Col xs={6} md={2} className={`py-4 ${classes.topcontentpartTwo}`}>
            <h4>Useful Links</h4>
            <ul>
              <li>Home</li>
              <li>About us</li>
              <li>Services</li>
              <li>Terms of service</li>
              <li>Privacy policy</li>
            </ul>
          </Col>

          <Col xs={6} md={2} className={`py-4 ${classes.topcontentpartTwo}`}>
            <h4>Our Services</h4>
            <ul>
              <li>Web Design</li>
              <li>Web Development</li>
              <li>Product Management</li>
              <li>Marketing</li>
              <li>Graphic Design</li>
            </ul>
          </Col>
          
          <Col xs={12} md={3} className={`py-4 ${classes.topcontentpartTwo}`}>
            <h4>Contact Us</h4>
            <p>A108 Adam Street</p>
            <p>New York, NY 535022</p>
            <p>United States</p>
            <p className="mt-4"><strong>Phone:</strong> <span>+1 5589 55488 55</span></p>
            <p><strong>Email:</strong> <span>info@example.com</span></p>
          </Col>
        </Row>
      </Container>

      <Container className={classes.Containerbottom}>
        <p className={classes.copyRight}>© <span>Copyright</span> <strong className="px-1">Tempo</strong> <span>All Rights Reserved</span></p>
        <div className={classes.cradit}>Designed by <span>BootstrapMade</span></div>
      </Container>
    </div>
  );
};

export default Footercomp;
