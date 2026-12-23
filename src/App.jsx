import gsap from "gsap"
import { ScrollTrigger, SplitText } from "gsap/all"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Cocktails from "./components/Cocktails"
import About from "./components/About"
import Art from "./components/Art"
import Menu from "./components/Menu"
import { ReactLenis } from 'lenis/react'
import Contact from "./components/Contact"



gsap.registerPlugin(ScrollTrigger, SplitText)

const App = ()=>{
    

    return (
        <ReactLenis root options={{ anchors: true }}>
            <main>                
                <Navbar/>
                <Hero/>
                <Cocktails/>
                <About/>
                <Art/>
                <Menu/>
                <Contact/>
            </main>
        </ReactLenis>
    )
}

export default App