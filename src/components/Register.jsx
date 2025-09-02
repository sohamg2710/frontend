import React, { useState } from 'react'

function Register() {



  




    const [name,setName] = useState('');
    const [surname , setSurname] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [role,setRole]  = useState('agent');

  
    const Styles = {
formcss:{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding :10,
            justifyContent: 'center',
        },

        
         
        inputField:{
            height:20,
            padding:10,
            margin:10,
        }

    }



    const handleSubmit = async (e) => {
 

    try {
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name,surname , email, password,role }),
      });
      const data = await response.json();
      if (response.ok) {
         console.log('Login successful:', data);
        alert(`Registraion successful! Welcome ${data.user?.name || ''}`);
         localStorage.setItem('token', data.token);
      } else {
       }
    } catch (err) {
      console.error('Error:', err);
    } 
  };


  return (
    <div>
      <h1>Registration page</h1>
      <div style={Styles.formcss}>

            <input style={Styles.inputField} type="name" value={name}  onChange={(e) => {setName(e.target.value),console.log("name : ",name)}}  placeholder='Enter name'/>

    <input style={Styles.inputField} type="surname" value={surname}  onChange={(e) => {setSurname(e.target.value),console.log("surname : ",surname)}}  placeholder='Enter surname'/>

    <input style={Styles.inputField} type="email" value={email}  onChange={(e) => {setEmail(e.target.value),console.log("email : ",email)}}  placeholder='Enter email'/>
    <input style={Styles.inputField} type="password" value={password}  onChange={(e) => {setPassword(e.target.value),console.log("password : ",password)}}  placeholder='Enter pasword'/>
    <input style={Styles.inputField} type="role" value={role}  onChange={(e) => {setRole(e.target.value),console.log("role : ",role)}}  placeholder='Enter role'/>
     
<button onClick={handleSubmit}>Register</button>
      </div>
    </div>
  )
}

export default Register
