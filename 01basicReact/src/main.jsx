import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import React from 'react'

function MyApp(){
  return (
    <h1>hello | sanjay</h1>
  )
}

const userName = "Sanjay";

const reactElement = React.createElement(
  'a',
  {href:'https://google.com', target:'_blank'},
  'click to visit google',
  userName
)

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,
  // MyApp()
  // <MyApp/>
  reactElement
)
