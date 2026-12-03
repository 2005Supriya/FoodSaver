import "./Contact.css";
import {useState} from "react";

function Contact(){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [message,setMessage]=useState("");

    function handleSubmit(e){
    e.preventDefault();
    setName("");
    setEmail("");
    setMessage("");
}
    return(
        <section className="contact">
            <h2>Contact Us</h2>
            <p>Have questions or suggestions? We'd love to hwear from you.</p>
            <form onSubmit={handleSubmit} className="contactform">
                <label htmlFor="name">Name</label>
                <input id ="name" type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
                <label htmlFor="email">Email</label>
                <input id="email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                <label htmlFor="message">Message</label>
                <textarea id="message" value={message} onChange={(e)=>setMessage(e.target.value)}></textarea>
                <button>Send Message</button> 

            </form>
            
        </section>

    )
}
export default Contact;