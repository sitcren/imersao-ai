import Audience from "./components/Audience"
import Bio from "./components/Bio"
import FixedMenu from "./components/FixedMenu"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import HeroForm from "./components/HeroForm"
import Learning from "./components/Learning"



function App() {

  return (
    <>
    <FixedMenu/>
      <Hero/>
      <Learning/>
      <Audience/>
      <Bio/>
      <Footer/>
    </>
  )
}

export default App
