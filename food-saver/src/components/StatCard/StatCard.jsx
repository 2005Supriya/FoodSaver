import "./StatCard.css";
function StatCard(props){
    return(
        <div className="statcard">
            <div className="staticon">
                {props.icon}
            </div>
            <div className="statnumber">
                {props.number}
            </div>
            <h3>{props.title}</h3>
        </div>

    )
}
export default StatCard;