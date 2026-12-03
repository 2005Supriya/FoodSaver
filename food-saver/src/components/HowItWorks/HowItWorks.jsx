import "./HowItWorks.css";
import StepCard from "../StepCard/StepCard";
import { FaPlusCircle, FaClock, FaBell, FaHandHoldingHeart } from "react-icons/fa";

const steps=[
    {
        number:"1",
        icon: <FaPlusCircle />,
        title: "Add Food",
        description: "Add your food items with their expiry dates."
    },
    {
        number: "2",
        icon: <FaClock />,
        title: "Track Expiry",
        description: "FoodSaver keeps track of expiry dates automatically."
    },
    {
        number: "3",
        icon: <FaBell />,
        title: "Get Alerts",
        description: "Receive reminders before your food expires."
    },
    {
        number: "4",
        icon: <FaHandHoldingHeart />,
        title: "Cook or Donate",
        description: "Use the food in recipes or donate it before it expires."
    }

];
function HowItWorks(){
    return(
        <section className="work" id="how-it-works">
            <h2>How It Works</h2>
            <p>Follow these simple steps to reduce food waste and make smarter use of your food.</p>
            <div className="workcontainer">
                  {steps.map((step,index)=>(
                    <StepCard
                    number={step.number}
                    icon={step.icon}
                    title={step.title}
                    description={step.description}
                    key={index}
                    />

                  ))}
                
                
            </div>

        </section>
    )
}
export default HowItWorks;