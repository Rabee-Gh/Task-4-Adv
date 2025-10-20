import "./Home.css"
import Nav from "../../Components/Nav/Nav"
import Hero from "../../Components/Hero/Hero"
import HowItWorks from "../../Components/HowItWorks/HowItWorks"
import Heading from "../../Components/Heading/Heading"
import Draem from "../../Components/Draem/Draem"
import PropertyList from "../../Components/PropertyList/PropertyList"
import Footer from "../../Components/Footer/Footer"
import PropertyFilter from "../../Components/PropertyFilter/PropertyFilter"
const Home = () => {
  return (
    <>
        <div className="main-header">
          <Nav logo="/Task-4-Adv/assets/logo.png" sec={["Home","About","Service","New Property","Contact"]}/>
        <Hero />
        </div>
        <Heading heading="How it Works" subheading="Lorem ipsum dolor sit amet, consectetur adipiscing eli"/>
        <HowItWorks />
        <Draem/>
        <Heading heading="Most Trending" subheading="Lorem ipsum dolor sit amet, consectetur adipiscing eli"/>
        <PropertyList />
        <Heading heading="Best Real Estate Deals" subheading="Lorem ipsum dolor sit amet, consectetur adipiscing eli"/>
        <PropertyFilter />
        <Footer />
    </>
  )
}

export default Home