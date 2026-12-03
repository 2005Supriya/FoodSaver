import "./Navbar.css";
function Navbar(){
    return(
        <nav className="navbar">
            <div className="logo">
                🌿FoodSaver
            </div>
            <ul className="nav-links">
                <li><a href="#">Home</a></li>
                <li><a href="#dashboard">Dashboard</a> </li>
                <li><a href="#addfood">Inventory</a></li>
                <li> <a href="#how-it-works">How It Works</a> </li>
                <li> <a href="#about"> About</a></li>
            </ul>
            <a href="#addfood" className="add-btn">Add Food</a>
        </nav>
    );
}
export default Navbar;