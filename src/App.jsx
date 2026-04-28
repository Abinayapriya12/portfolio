import About from "./components/About"
import heroImg from "./assets/hero.png"
import "./App.css"
import Header from "./components/Header"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Content from "./components/Content"
import Footer from "./components/Footer"
import Resume from "./components/Resume"
import Experience from "./components/Experience"

function App() {
    
  return (
    <>
   
   <div className=" dark:bg-black  dark:text-white">
      <Header/>
      <About/>
      <Skills/>
      <Content/>
      <Projects/>
      <Experience/>
      <Resume/>
      <Footer/>
      
      </div> 
    </>
  )
}

export default App
