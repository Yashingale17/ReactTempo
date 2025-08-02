import Classes from './Faq.module.css';
import { Container } from "react-bootstrap";
import SectionTitle from '../../Components/SectionTitle/SectionTitle';
import Accordion from 'react-bootstrap/Accordion';
const FaqComp = () => {
  return (
    <Container className={Classes.ServicesContainer}>
      <SectionTitle Title="Frequently Asked Questions" Text="Direda Flowed" />
      <Accordion defaultActiveKey="0">
        <Accordion.Item eventKey="0">
          <Accordion.Header className={Classes.AccHead}>Non consectetur a erat nam at lectus urna duis?</Accordion.Header>
          <Accordion.Body className={Classes.AccBody}>
            Feugiat pretium nibh ipsum consequat. Tempus iaculis urna id volutpat lacus laoreet non curabitur gravida. Venenatis lectus magna fringilla urna porttitor rhoncus dolor purus non.
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="1">
          <Accordion.Header>Feugiat scelerisque varius morbi enim nunc faucibus?</Accordion.Header>
          <Accordion.Body>
            Dolor sit amet consectetur adipiscing elit pellentesque habitant morbi. Id interdum velit laoreet id donec ultrices. Fringilla phasellus faucibus scelerisque eleifend donec pretium. Est pellentesque elit ullamcorper dignissim. Mauris ultrices eros in cursus turpis massa tincidunt dui.
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>

    </Container>

  )
}

export default FaqComp;