import React from 'react'
import '../App.css'
import { Link, useNavigate } from 'react-router-dom'

export default function Landing() {
  const router = useNavigate();

  return (
    <div className='landingPageContainer'>
      <nav>
        <div className="navHeader"><h2>WEBx</h2> </div>
        <div className="navList"> 
            <p onClick={()=>{
              router("/aljk23")
            }}> join as guest</p>
            <p onClick={()=>{
              router("/auth")
            }}> Register</p>

            <div onClick={()=>{
              router("/auth")
            }} role="button">
                <p>login</p>
            </div>
        </div>
      </nav>
      
      <div className="landingMainContainer">
        <div>
            <h1><span style={{color:"pink"}}>WEBX </span></h1>
            <p>Your privacy our AIM!</p>
            <div role='button'>
                <Link to={"/auth"}>Get started</Link>
            </div>
        </div>
        <div>
            <img src="https://images.unsplash.com/photo-1612831455359-970e23a1e4e9?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmlkZW9jYWxsfGVufDB8fDB8fHww" alt="Video Call Landing" />
        </div>
      </div>
    </div>
  )
}
