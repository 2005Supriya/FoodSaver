import "./Problem.css";
import { FaAppleAlt } from "react-icons/fa";
import {useState} from "react";
import { FaMoneyBillWave } from "react-icons/fa";
import { FaGlobeAsia } from "react-icons/fa";
function Problem(){
    const [selectedCard,setSelectedCard]=useState(null);
    const information = {
    waste: {
        title: "Food Waste",
        text: "A huge amount of food is wasted every year. Food often gets thrown away because people forget about expiry dates or buy more than they need. Food Saver helps users track their food and consume it before it expires."
    },

    money: {
        title: "Save Money",
        text: "When food expires before it is consumed, the money spent buying that food is also wasted. By tracking food items and their expiry dates, Food Saver helps users make better use of the groceries they already have."
    },

    planet: {
        title: "Save Our Planet",
        text: "Food production requires water, land, energy and transportation. When food is wasted, these resources are wasted too. Reducing food waste helps conserve resources and reduce unnecessary environmental impact."
    }
};
    return (
        <section className="problem" id="problem">
            <h2>Why Food Waste Matters?</h2>
            <p>Every year, millions of tons of food are wasted, leading to financial loss, environmental damage, and hunger. Our platform  helps reduce food waste by managing food efficiently.</p>
            <div className="problemcards">
                <div className="card">
                    <div className="emoji"><FaAppleAlt /></div>
                    <h3>931 Million</h3>
                    <p>Tons of food are wasted every year.</p>
                    <button className="card-btn"
                            onClick={()=>setSelectedCard("waste")}
                    >Learn More</button>
                </div>
                <div className="card">
                    <div className="emoji"> <FaMoneyBillWave /></div>
                    <h3>Save Money</h3>
                    <p>Better food management helps reduce grocery expenses.</p>
                    <button className="card-btn"
                            onClick={()=>setSelectedCard("money")}
                    >Learn More</button>
                </div>
                <div className="card">
                    <div className="emoji"> <FaGlobeAsia /></div>
                    <h3>Save Planet</h3>
                    <p>Reducing food waste helps protect our environment.</p>
                    <button className="card-btn"
                            onClick={()=>setSelectedCard("planet")}
                    >Learn More</button>
                </div>
            </div>
            {selectedCard && (
                <div className="modeloverlay"
                     onClick={()=>setSelectedCard(null)}
                >
                    <div className="modal"
                    onClick={(e)=>e.stopPropagation()}
                    >
                        <button className="closebtn"
                         onClick={()=>setSelectedCard(null)}
                        >x</button>
                        <h2>{information[selectedCard].title}</h2>
                        <p>{information[selectedCard].text}</p>
                        <button className="modalbtn"
                        onClick={()=>setSelectedCard(null)}>Got it</button>
                    </div>
                </div>
            )}

        </section >

    );
}
export default Problem;