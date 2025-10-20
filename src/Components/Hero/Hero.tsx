import "./Hero.css"

const Hero = () => {
  return (
    <div className="hero">
        <img src="/Task-4-Adv/assets/hero.png" alt="" className="hero-img"/>
       <div className="hero-content">
         <div className="hero-head">
          <h1>Discover a place you will love to live</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.</p>
        </div>

        <div className="hero-card">
          <div className="heros">
            <img src="/Task-4-Adv/assets/hero1.png" alt="any" style={{padding:"0"}}/>
            <div className="sub-hero">
              <h4>Location</h4>
            <p>Ahmedabad, India</p>
            </div>
          </div>

          <div className="heros">
            <img src="/Task-4-Adv/assets/hero2.png" alt="any" />
            <div className="sub-hero">
            <h4>Price</h4>
            <p>$1000 - $10,000</p>
            </div>
          </div>
          <div className="heros">
            <img src="/Task-4-Adv/assets/hero3.png" alt="any" />
            <div className="sub-hero">
            <h4>Type of Property</h4>
            <p>Apartment</p>
            </div>
          </div>
        </div>
       </div>
    </div>
  )
}

export default Hero