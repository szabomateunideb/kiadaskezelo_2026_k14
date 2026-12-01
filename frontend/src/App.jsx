import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import HelloPage from "./pages/HelloPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisztracioPage from "./pages/RegisztracioPage.jsx";

export default function App() {

  const [oldal, setOldal] = useState(localStorage
      .getItem('token')? 'lista': 'belepes');

  function belepes(token){
    localStorage.setItem('token', token)
    setOldal('lista')
  }

  function kilepes(){
    localStorage.removeItem('token')
    setOldal('belepes')
  }

  if(oldal === 'belepes'){
    return <LoginPage onSikeresBelepes={belepes}
                      onRegisztracio={() => setOldal('regisztracio')} />
  }
  if(oldal === 'regisztracio'){
    return <RegisztracioPage
        onVissza={() => setOldal('belepes')}/>
  }

  return (
      <>
        <header>
          <b>Kiadáskezelő</b>
          <button onClick={kilepes}>Kilépés</button>
        </header>

        <p>Ide jön a felhasználók listája</p>
      </>
  )
}
