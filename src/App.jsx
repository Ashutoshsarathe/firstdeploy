import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/NavBar'
import AllRoutes from './components/AllRoutes'

function App() {

  return (
    <>
      <NavBar/>
      <AllRoutes/>
    </>
  )
}

export default App

