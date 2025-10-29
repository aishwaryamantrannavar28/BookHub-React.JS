import React from 'react'
import { Outlet,Link } from 'react-router-dom'
const Welcome = () => {
  return (
    <div>
      <div className='main'><div id='div1'><div className="welcome-container">
      <div className="welcome-box">
        <p className="quote">"Books are a uniquely portable magic"</p>
        <p className="author">— Stephen King</p>
        <h1 className="headline">Welcome Reader's📖</h1></div></div>
        <div className="button-group">
          <Link to="/Login" className="btn">Login</Link>
          <Link to="/SignUp" className="btn">SignUp</Link>
        </div>
      </div>
     
    </div></div>
  )
}

export default Welcome