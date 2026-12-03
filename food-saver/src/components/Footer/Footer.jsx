import "./Footer.css";

const links=[
                "Home",
                "features",
                "Contact"
               
            ];
const socials=[
    "GitHub",
    "LinkedIn",
    "Instagram"
];            
function Footer(){
    return(
        <footer className="footer">
            <h2>FoodSaver</h2>
            <p className="footerdesc">Reducing food waste and building a sustainable future.</p>
            <div className="footersection">
                
            <div className="footerlinks">
                <h3>Quick Links</h3>
                
                    <ul>
                        {links.map((link,index)=>(
                        <li key={index}>{link}</li>
                        ))}
                    </ul>
                </div>
                <div className="footersocial">
                        <h3>Follow Us</h3>
                        <ul>
                            {socials.map((social,index)=>(
                            <li key={index}>{social}</li>
                            ))}

                        </ul>

                </div>
            
            </div>
            <p className="copyright">
                @ 2026 FoodSaver. All Rights Reserved.
            </p>
        </footer>

    )
}
export default Footer;