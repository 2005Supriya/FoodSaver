import "./Dashboard.css";

function Dashboard({foods}){
    const totalFoods=foods.length;
    function getExpiryStatus(expiryDate){
        const expiry=new Date(expiryDate);
        const today = new Date();

        expiry.setHours(0,0,0,0);
        today.setHours(0,0,0,0);
        const daysLeft = (expiry-today)/(24*60*60*1000);
        if(expiry<today){
            return "🔴 Expired"
        }
        else if(daysLeft<=3){
            return "🟡 Expiring Soon";
        }
        else{
            return "🟢 Fresh";
        }
    }


    
    const freshFoods=foods.filter(
        (food)=>getExpiryStatus(food.expiryDate)==="🟢 Fresh"
    ).length;
    const expiringSoonFoods=foods.filter(
        (food)=>getExpiryStatus(food.expiryDate)==="🟡 Expiring Soon"
    ).length;

    const expiredFoods=foods.filter(
        (food)=>getExpiryStatus(food.expiryDate)==="🔴 Expired"
    ).length;
    const expiringFoods = foods.filter(
        (food)=>getExpiryStatus(food.expiryDate)==="🟡 Expiring Soon"
    );


    return(
        <section className="dashboard" id="dashboard">
            <h2>Food Dashboard</h2>
            <p>Track your food and reduce waste.</p>
            <div className="dashboardcard total">
                <h3>Total Food Items</h3>
                <p>{totalFoods}</p>
            </div>
            <div className="dashboardcard fresh">
                <h3>Fresh</h3>
                <p>{freshFoods}</p>
            </div>
            <div className="dashboardcard expiring">
                <h3>Expiring Soon</h3>
                <p>{expiringSoonFoods}</p>
            </div>
            <div className="dashboardcard expired">
                <h3>Expired</h3>
                <p>{expiredFoods}</p>
            </div>
            <div className="expiringsection">
                <h3>Expiring Soon</h3>
                {expiringFoods.length===0?(
                    <p>No food items are expiring
                        soon.
                    </p>
                ):(
                    expiringFoods.map((food)=>(
                        <div className="expiringfood" key={food.id}>
                            <h4>{food.foodName}</h4>
                            <p>Expiry:{food.expiryDate}</p>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
}
export default Dashboard;