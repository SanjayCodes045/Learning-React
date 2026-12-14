import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  

  return (
    <>
      <h1 className='bg-green-400 text-black-500 p-4  rounded-xl mb-5'>Tailwind Test</h1>
      <Card username="Sanjay" btnText='click me'/>
      <Card username="Chai or code"/>
      
    </>
  )
}

export default App
