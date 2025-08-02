import { FiActivity } from "react-icons/fi";
import Classes from './SectionCard.module.css'

const SectionCard = ({Icon , Title , Desc}) => {
  return (
    <div className={Classes.Card}>
      <div className={Classes.overlay}></div>
      <div>{
         Icon ? <Icon/> : <FiActivity />
        }</div>
      <h3>{Title}</h3>
      <p>{Desc}</p>
    </div>
  )
}

export default SectionCard;