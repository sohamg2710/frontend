import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import Welcome from './components/Welcome'
import Register from './components/Register'
import Auth from './components/Auth'

function App() {

const [loggedIn, setloggedIn]  = useState(false);

 useEffect(  () => {
    const token =   localStorage.getItem('token');
    if(token){
    setloggedIn(true);
    }
  }, []);
  return (
    <>
     {loggedIn ? <Welcome/> : <Auth/>}
    </>
  )
}

export default App
