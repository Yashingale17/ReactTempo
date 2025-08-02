import React from "react";
import classes from "./FeatureSection.module.css";
import { Container, Row, Col } from "react-bootstrap";

import { FaEye } from "react-icons/fa"; // Eye icon
import { FaInfinity } from "react-icons/fa"; // Infinity icon
import { FaGraduationCap } from "react-icons/fa"; // Graduation Cap icon
import { MdHexagon } from "react-icons/md"; // Hexagon icon (Material Design)
import { RiShuffleLine } from "react-icons/ri"; // Shuffle icon (Remix Icons)
import { FaStar } from "react-icons/fa"; // Star icon
import { FaGem } from "react-icons/fa"; // Gem icon
import { FaVideo } from "react-icons/fa"; // Video icon
import { FaHeartbeat } from "react-icons/fa"; // Heartbeat icon
import { FaSun } from "react-icons/fa"; // Sun icon
import { FaCogs } from "react-icons/fa"; // Cogs/Gears icon
import { FaWrench } from "react-icons/fa"; // Wrench icon


const features = [
  { icon: <FaEye style={{ color: "#f5a623" }} />, text: "Lorem Ipsum" },
  { icon: <FaInfinity style={{ color: "#4a90e2" }} />, text: "Dolor Sitena" },
  { icon: <FaGraduationCap style={{ color: "#f50057" }} />, text: "Sed perspiciatis" },
  { icon: <MdHexagon style={{ color: "#8e44ad" }} />, text: "Magni Dolores" },
  { icon: <RiShuffleLine style={{ color: "#4a90e2" }} />, text: "Nemo Enim" },
  { icon: <FaStar style={{ color: "#f5a623" }} />, text: "Eiusmod Tempor" },
  { icon: <FaGem style={{ color: "#2ecc71" }} />, text: "Midela Teren" },
  { icon: <FaVideo style={{ color: "#007bff" }} />, text: "Pira Neve" },
  { icon: <FaHeartbeat style={{ color: "#e74c3c" }} />, text: "Verdo Park" },
  { icon: <FaSun style={{ color: "#2ecc71" }} />, text: "Flavor Nivelanda" },
  { icon: <FaCogs style={{ color: "#ff9800" }} />, text: "Dirada Pack" }, // Cogs/Gears
  { icon: <FaWrench style={{ color: "#00bcd4" }} />, text: "Moton Ideal" }, // Wrench
];




const FeatureSection = () => {
  return (
    <Container className={classes["feature-container"]}>
      <Row className="justify-content-center">
        {features.map((feature, index) => (
          <Col
            key={index}
            xs={12}
            sm={6}
            md={4}
            lg={3}
            className={`d-flex justify-content-center ${classes.featureBox}`}
          >
            <div className={classes["feature-card"]}>
              <span className={classes["feature-icon"]}>{feature.icon}</span>
              <span className={classes["feature-text"]}>{feature.text}</span>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default FeatureSection;
