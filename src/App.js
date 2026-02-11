import logo from './logo.svg';
import './App.css';
import ContactCard from './components/ContactCard';
import { useState ,useEffect} from 'react';

function App() {
  /*const contacts=[{
  avatarURL:"https://randomuser.me/api/portraits/men/44.jpg",
  name:'Lokesh Reddy',
  email:'lokeshreddypeddamallu@gmail.com',
  age:24
  },
{avatarURL:"https://randomuser.me/api/portraits/men/44.jpg",
  name:'Lokesh Reddy',
  email:'lokeshreddypeddamallu@gmail.com',
  age:24
  },
  {avatarURL:"https://randomuser.me/api/portraits/men/44.jpg",
  name:'Lokesh Reddy',
  email:'lokeshreddypeddamallu@gmail.com',
  age:24
  },
  {avatarURL:"https://randomuser.me/api/portraits/men/44.jpg",
  name:'Lokesh Reddy',
  email:'lokeshreddypeddamallu@gmail.com',
  age:24
  }];*/
  const [contacts,setContacts]=useState([]);
  useEffect(()=>{
  fetch("https://randomuser.me/api/0.8/?results=50")
  .then((response)=>response.json())
  .then((data)=>setContacts(data.results));
  },[]);


  return (
    <div className='contact-list'>
    {contacts.map((contact,index)=>{
      return <ContactCard key={index} avatarURL={contact.user.picture.large} name={`${contact.user.name.title} ${contact.user.name.first} ${contact.user.name.last}`} email={contact.user.email} phone={contact.user.cell}/>
    })
  }
    </div>
  );
}

export default App;
