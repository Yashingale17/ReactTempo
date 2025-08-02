import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaAngleRight } from "react-icons/fa6";
import { FaBriefcase, FaBroadcastTower, FaGem, FaTv } from 'react-icons/fa';
import classes from './About.module.css';

const AboutComp = () => {

  const aboutData = [
    { icon: <FaBriefcase />, title: "Corporis voluptates sit", description: "Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip" },
    { icon: <FaGem />, title: "Corporis voluptates sit", description: "Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip" },
    { icon: <FaBroadcastTower />, title: "Corporis voluptates sit", description: "Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip" },
    { icon: <FaTv />, title: "Corporis voluptates sit", description: "Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip" }
  ];

  return (
    <div className={classes.AboutMain}>
      <div className={classes.TitleContainer}>
        <button>About</button>
        <p>Learn More<span> About Us</span></p>
      </div>
      <Container className={classes.AboutContainer}>
        <Row className={classes.AboutRow}>
          {/* About Left */}
          <Col sm={12} md={6} lg={6} className={classes.aboutLeft}>
            <h3>Voluptatem dignissimos provident quasi</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit
            </p>
            <button className={classes.aboutleftBtn}>
              About us <FaAngleRight />
            </button>
          </Col>
          
          {/* About Right */}
          <Col sm={12} md={6} lg={6} className={classes.aboutRight}>
            <div className={classes.aboutrightmain}>
              {aboutData.map((item, index) => (
                <div className={classes.aboutrightmainbox} key={index}>
                  <div className={classes.abouticon}>
                    {item.icon}
                  </div>
                  <h4 className={classes.abouth3}>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AboutComp;
