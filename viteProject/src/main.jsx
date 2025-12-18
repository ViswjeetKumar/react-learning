import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import App from './App.jsx'
import Testing from './Testing'

const variable = " - Vishwajeet Vam!";
const reactElement= React.createElement(
  "a",
  {
    href:"https://google.com",
    target:"_blank"
  },
  "Click me to visit Google",
  variable
)
createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <Testing />
  // </StrictMode>
  reactElement
)
