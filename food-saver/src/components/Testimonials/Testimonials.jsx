import "./Testimonials.css";
import TestimonialCard from "../TestimonialCard/TestimonialCard";
import { FaStar } from "react-icons/fa";
const testimonials=[
    {
        name: "Priya Sharma",
        role: "Student",
        review:
            "FoodSaver helped me reduce food waste and save money every month.",
        rating:5
    },

    {
        name: "Rahul Verma",
        role: "Working Professional",
        review:
            "Expiry reminders are very useful. I waste much less food now.",
        rating:5
    },

    {
        name: "Anjali Singh",
        role: "Home Chef",
        review:
            "The recipe suggestions are amazing. I can use leftover ingredients creatively.",
        rating: 5
    }
];
function Testimonials(){
    return (
        <section className="testimonial">
            <h2>What Our Users say?</h2>
            <p>Hear what our users have to say about how FoodSaver has helped them reduce food waste and save money.</p>
            <div className="testcontainer">
                {testimonials.map((testimonial,index)=>(
                    <TestimonialCard
                       key={index}
                       name={testimonial.name}
                       role={testimonial.role}
                       rating={testimonial.rating}
                       review={testimonial.review}
                    />

                ))}

                
            </div>

        </section>

    )
}
export default Testimonials;