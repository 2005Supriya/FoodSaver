import "./Statitics.css";
import StatCard from "../StatCard/StatCard";
import {
  FaUtensils,
  FaGlobeAsia,
  FaHandsHelping,
  FaRupeeSign
} from "react-icons/fa";
const statitics=[
    {
        icon: <FaUtensils/>,
        number:"10K+",
        title: "Meals Saved",

    },
    {
        icon: <FaGlobeAsia/>,
        number:"5 Tons",
        title:  "Food Waste Reduced",

    },
    {
        icon: <FaHandsHelping/>,
        number:"200+",
        title: "NGOs Helped",

    },
    {
        icon: <FaRupeeSign/>,
        number:"₹50K+",
        title:  "Money Saved",

    }
];
function Statitics(){
    return(
        <section className="statitics">
            <h2>Our Impact</h2>
            <p>Together we are reducing food waste and creating a more sustainable future.</p>
            <div className="statcontainer">
            {statitics.map((statitic,index)=>(
                <StatCard
                key={index}
                icon={statitic.icon}
                number={statitic.number}
                title ={statitic.title}
                />

            ))}
            </div>
        </section>

    )
}
export default Statitics;