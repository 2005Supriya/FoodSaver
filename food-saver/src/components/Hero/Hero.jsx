import "./Hero.css";
import heroImage from "../../assets/Hero-image.png";
function Hero(){
    return(
        <section className="hero" id="home">
            <div className="hero-left">
                <h1>Save Food. Save Money. Save the Planet.</h1>
                <p>Reduce food waste by tracking your groceries, receiving expiry alerts and discovering recipies before food goes bad.</p>
                <div className="herobtns">
                    <button className="firstbtn"
                        onClick={()=>{
                            document.getElementById("addfood").scrollIntoView({
                                behavior:"smooth"
                            });
                        }}
                        >
                        Get Started
                    </button>
                    <button  className="secondbtn"
                    onClick={()=>{
                        document.getElementById("problem").scrollIntoView({
                            behavior:"smooth"
                        });
                    }}
                       
                    >
                        Learn More
                    </button>
                </div>
            </div>
            <div className="hero-right ">
                <img src={heroImage} alt="FoodSaver" />

            </div>

        </section>
    );
}
export default Hero;