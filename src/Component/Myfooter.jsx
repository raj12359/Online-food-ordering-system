import React from 'react'
import "./Myfooter.css"
import { assets } from '../assets/assets'

const Myfooter = () => {
  return (
    <div className='footer'>
      <div className="footer-content">
        <div className="left">
          <img className='footer-logo' src={assets.mylogo}/>
          <div className="social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
          </div>
        </div>
        <div className="center">
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
            <li>Security</li>
          </ul>
        </div>
        <div className="right">
          <h2>Get In Touch</h2>
          <ul>
            <li>+91 1234567890</li>
            <li>foodora@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr/>
      <p className="copyright">By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies.</p>
    </div>
  )
}

export default Myfooter



