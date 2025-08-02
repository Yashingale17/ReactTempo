import Classes from './Services.module.css'
import SectionTitle from '../../Components/SectionTitle/SectionTitle';
import { Container , Row , Col } from "react-bootstrap";
import SectionCard from '../../Components/SectionCard/SectionCard';
import { BsBoundingBox } from "react-icons/bs";
import { FiActivity } from "react-icons/fi";
import { SlCalender } from "react-icons/sl";
import { BsBroadcast } from "react-icons/bs";
import FeatureSection from '../FeatureSection/FeaturServices';

const cardData = [
  {
    Icon : FiActivity,
    Title: "Lorem Ipsum",
    Desc : "Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi"
  },
  {
    Icon : BsBoundingBox,
    Title: "Lorem Ipsum",
    Desc : "Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi"
  },
  {
    Icon : SlCalender,
    Title: "Lorem Ipsum",
    Desc : "Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi"
  },
  {
    Icon : BsBroadcast,
    Title: "Lorem Ipsum",
    Desc : "Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi"
  }
]

const ServicesComp = () => {
  return (
    <>
     <Container className={Classes.ServicesContainer}>
      <SectionTitle Title="Services" Text="Services"/>

      <Row xs={1} sm={1} md={2} xl={4} className='g-4 px-2'>
        {
          cardData.map((d,i) =>(
            <Col key={i}>
              <SectionCard Icon={d.Icon} Title={d.Title} Desc={d.Desc} />
            </Col>
          ))
        }
      </Row>
    </Container>
    <FeatureSection/>
    </>
  )
}

export default ServicesComp;


