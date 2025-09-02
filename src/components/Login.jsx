import React, { useState } from 'react'



const Login = () => {
 

    

    const [email , setEmail ] = useState('');
    const [password, setPassword] = useState('');

    
const handleSubmit = async (e) => {
 

    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (response.ok) {
         console.log('Login successful:', data);
        alert(`Login successful! Welcome ${data.user?.name || ''}`);
         localStorage.setItem('token', data.token);
      } else {
       }
    } catch (err) {
      console.error('Error:', err);
    } 
  };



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

  return (
    <div style={Styles.formcss}>
            <h1>Login page</h1>

    <input style={Styles.inputField} type="email" value={email}  onChange={(e) => {setEmail(e.target.value),console.log("email : ",email)}}  placeholder='Enter email'/>
    <input style={Styles.inputField} type="password" value={password} onChange={(e) =>  { setPassword(e.target.value)  , console.log("password: ",password)}}  placeholder='Enter password'/>
    <button onClick={handleSubmit}>Login now</button>
    <h3>Do not have account ? <h2>Click here to register</h2> </h3>
    </div>
  )
}

export default Login

