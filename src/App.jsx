import 'bootstrap/dist/css/bootstrap.min.css';
import NavbarComp from './Sections/Global/Header/Navbar';
import Introcomp from './Sections/Introduction/Intro';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ServicesComp from './Sections/Services/Services';
import NotFoundPage from './Sections/PagenotFound/PNF';
import AboutComp from './Sections/About/AboutComp';
import Footercomp from './Sections/Global/Footer/Footer';
import Team from './Sections/Team/Team';
import Portfolio from './Sections/Portfolio/Portfolio';
import Teambox from './Sections/Team/Teambox';
import Contact from './Sections/Contact/Contact';

function App() {

  return (
    // <>
    // <NavbarComp/>
    // </>

    <BrowserRouter>
      <NavbarComp />
      <Routes>
        <Route index element={<Introcomp />} />
        <Route path='/Home' element={<Introcomp />} />
        <Route path='/About' element={<AboutComp/>}/>
        <Route path='/Services' element={<ServicesComp />} />
        <Route path='/Portfolio' element={<Portfolio/>}/>
        <Route path='/Team' element={<Team/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
      <Footercomp/>
    </BrowserRouter>
  )
}

export default App
