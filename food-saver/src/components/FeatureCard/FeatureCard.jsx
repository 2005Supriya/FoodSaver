import "./FeatureCard.css";

function FeatureCard(props){
    return(
        <div className="feature-card">
            <div className="feature-icon">{props.icon}</div>
            <h3>{props.title}</h3>
            <p>{props.description}</p>
            <button className="feature-btn">Learn More</button>
        </div>
    );
}
export default FeatureCard;