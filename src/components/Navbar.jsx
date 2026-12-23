import { useGSAP } from "@gsap/react"
import { navLinks } from "../../constants"
import gsap from "gsap"



const Navbar = ()=>{


    useGSAP(()=>{
        const navTween = gsap.timeline({
            scrollTrigger:{
                trigger:'.site-nav',
                start:'bottom top',
                toggleActions:'play none none reverse'
            }
        })

        navTween.fromTo(
            '.site-nav',
            {backgroundColor:'transparent', backgroundFilter:'blur(0px)'},
            {
                backgroundColor:'#00000080',
                backgroundFilter:'blur(10px)',
                duration:1,
                ease: 'power1.inOut'
            }
        )
    })

    return (
        <nav className="site-nav">
            <div>
                <a href="#hero" className="flex items-center gap-2">
                    <img src="/images/logo.png" alt="logo" />
                    <p>Joy Pour</p>
                </a>

                <ul>
                    {navLinks.map((link)=>(
                        <li key={link.id}>
                            <a href={`#${link.id}`}>
                                {link.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}

export default Navbar