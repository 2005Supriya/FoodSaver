import "./StepCard.css";
function StepCard(props){
    return(
        <div className="stepcard">
            <div className="stepnumber">
                {props.number}
            </div>
            <div className="stepicon">
                {props.icon}
            </div>
            <h3>{props.title}</h3>
            <p>{props.description}</p>
        </div>
    );
}
export default StepCard;