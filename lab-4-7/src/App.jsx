// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
function ProfileIcon() {
  return (
    <div>Banana</div>
  );
}

function Header() {
  return (
    <header>
      <ProfileIcon />
    </header>
  );
}

function App() {
  const user ="john Doe";

  return (
    <>
    <div>
      <Header />
    </div>
    </>
  )
}

export default App
