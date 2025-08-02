import Classes from './SectionTitle.module.css'

const SectionTitle = ({Title , Text}) => {
  return (
    <div className={Classes.TitleContainer}>
      <button>{Title}</button>
      <p>Check Our <span>{Text}</span></p>
    </div>
  )
}

export default SectionTitle;