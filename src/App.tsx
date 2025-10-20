import './App.css'
import Home from './Pages/Home/Home'
import  { useEffect } from 'react';
function App() {
useEffect(() => {
    const splashScreen = document.getElementById('splash-screen');
    if (splashScreen) {
   
      setTimeout(() => {
        splashScreen.classList.add('hidden');
      }, 3000); 
    }
  }, []); 


  return (
    <>
      <Home/>
    </>
  )
}

export default App
