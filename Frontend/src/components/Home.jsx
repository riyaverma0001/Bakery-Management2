import Header from "./Sections/Header"
import Hero from "./Sections/Hero"
import Welcome from "./Sections/Welcome"
import ProductSection from "./Sections/ProductSection"   
import SpecialRecipe from "./Sections/SpecialRecipe"
import Services from "./Sections/Services"
import Menu from "./Sections/Menu"
import Client from "./Sections/Client"
import Chef from "./Sections/Chef"
import Blog from "./Sections/Blog"
import Contact from "./Sections/Contact"
import Footer from "./Sections/Footer"

export const Home = () => {
    return (
        <>
            <Header/>
            <Hero/>
            <Welcome/>
            <SpecialRecipe/>
            <ProductSection/>   
            
            <Services/>
            <Menu/>
            <Client/>
            <Chef/>
            <Blog/>
            <Contact/>
            <Footer/>
        </>
    )
}
