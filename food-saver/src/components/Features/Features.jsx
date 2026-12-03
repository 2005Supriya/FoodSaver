import "./Features.css";
import FeatureCard from "../FeatureCard/FeatureCard";
import  {FaBoxOpen, FaBell, FaUtensils, FaHandHoldingHeart} from "react-icons/fa";
const features=[
    {
        icon:<FaBoxOpen />,
        title:"Inventory Tracking",
        description:"Keep track of all you food items in one place."
    },
    {
        icon:<FaBell />,
        title:"Expiry Alerts",
        description:"Receive reminders before your food expires."

    },
    {
        icon: <FaUtensils />,
        title: "Smart Recipes",
        description: "Get recipe suggestions using leftover ingredients."
    },

    {
        icon: <FaHandHoldingHeart />,
        title: "Food Donation",
        description: "Donate surplus food to nearby NGOs."
    }
];
function Features(){
    return(
        <section className="features">
            <h2>Our Features</h2>
            <p>FoodSaver priovides smart features to help reduce food waste, save money, and protect the environment.</p>
            <div className="features-container">
                {features.map((feature,index)=>(
                    <FeatureCard
                        key={index}
                        icon={feature.icon}
                        title={feature.title}
                        description={feature.description}
                />

            ))}
                
            </div>

        </section>

    );
}
export default Features;