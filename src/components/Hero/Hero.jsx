import hand_icon from "../Assets/hand_icon.png"
import arrow_icon from "../Assets/arrow.png"
import hero_img from "../Assets/hero_image.png"
import './Hero.css'

const Hero = () => {
    return (
        <div className="hero">
            <div className="hero-left">
                <h2>NEW ARRIVALS ONLY</h2>
                <div className="hero-hand-left">
                    <p>New </p>
                    <img src={hand_icon} alt="" />
                </div>
                <p>Collections</p>
                <p> for Everyone</p>
                <div className="hero-left-btn">
                    <h3>Latest Collection</h3>
                    <img src={arrow_icon} alt="" />
                </div>
            </div>

            <div className="hero-right">
                <img src={hero_img} alt="" />
            </div>
        </div>
    )
}

export default Hero
