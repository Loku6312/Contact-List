import React,{useState} from 'react';
const ContactCard = (props) => {
    const [showPhone, setShowPhone]=useState(false);
    return <div className='contact-card'>
    <img src={props.avatarURL} alt="Conatct"></img>
    <div className='user-details'>
    <p>Name:{props.name}</p>
    <p>Email: {props.email}</p>
    <button onClick={()=>setShowPhone(!showPhone)}>Toggle Contact</button>
    {showPhone &&<p>Phone: {props.phone}</p>}
    </div>
    </div>
}
export default ContactCard;