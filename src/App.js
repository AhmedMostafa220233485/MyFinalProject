import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import  NavBar  from './compoments/navBar'; 
import  {Banner}  from './compoments/Banner';
import Skill from './compoments/Skill'
import { Projects } from './compoments/Projects';
import { Contact } from './compoments/Contact';
import { Newsletter } from './compoments/Newsletter';
import {Footor} from './compoments/Footor'
function App() {
  return (
    <div className="App">
      <NavBar />
       <Banner />
       <Skill />
       <Projects />
       <Contact/>
       <Newsletter/>
       <Footor/>
    </div>
  );
}

export default App;