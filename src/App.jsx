import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hero from "./Hero.jsx";
import Bio from "./Bio.jsx"
import Skills from "./Skills.jsx"
import Education from "./Education.jsx"
import Footer from "./Footer.jsx"

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 

function App() {

  return (
    <>
      <Hero />
      <Bio />
      <Skills />
      <Education />
      <Footer/>
    </>
  )
} 

export default App
