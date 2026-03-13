import React from 'react'
import './App.css'
import moumi from './moumi.jpg'

function Header() {
  return (
    <header>
      <img src={moumi} alt="Profile" className="profile-pic" />
      <h1>Mohor Banerjee</h1>
      <h2>Computer Science Engineer</h2>
    </header>
  )
}


export default Header