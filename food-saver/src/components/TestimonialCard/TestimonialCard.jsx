import "./TestimonialCard.css";
import { FaStar } from "react-icons/fa";
function TestimonialCard(props){
    return(
        <div className="testcard">
            <div className="testrate">
                <FaStar/>
                <FaStar/>
                <FaStar/>
                <FaStar/>
                <FaStar/>

            </div>
            <p className="testreview">{props.review}</p>
            
            <div className="testname">
                {props.name}
            </div>
            <div className="testrole">
                {props.role}
            </div>
            
           
        </div>


    )
}
export default TestimonialCard;