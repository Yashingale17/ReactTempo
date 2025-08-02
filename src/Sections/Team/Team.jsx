import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import classes from './Teamstyle.module.css';
import SectionTitle from '../../Components/SectionTitle/SectionTitle';
import Teambox from './Teambox';

import Team1 from './Team1.jpg';
import Team2 from './Team2.jpg';
import Team3 from './Team3.jpg';
import Team4 from './Team4.jpg';

const TeamData = [
  { name: "Walter White", role: "Chief Executive Officer", image: Team1 },
  { name: "Sarah Jhonson", role: "Product Manager", image: Team2 },
  { name: "William Anderson", role: "CTO", image: Team3 },
  { name: "Amanda Jepson", role: "Accountant", image: Team4 },
];

const Team = () => {
  return (
    <div className={classes.TeamMain} style={{paddingBottom:"80px", paddingTop:"40px"}}>
      <SectionTitle Title="Team" Text="team " />
      <Container>
        <Row xs={1} sm={2} md={2} lg={4} xl={4} className="g-4 px-2">
          {TeamData.map((member, index) => (
            <Col key={index}>
              <Teambox images={member.image} Name={member.name} Role={member.role} />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Team;
