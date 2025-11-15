import React from 'react'
import './Hero.css'
import profile from '../../assets/profile.jpg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import resume from '../../assets/Nandit Sharma.pdf'
const Hero = () => {
  return (
    <div id="home" className="hero">
        <img src={profile} alt="" />
        <h1><span>I'm Dheeraj Captain, </span>frontend developer and software developer based in Rampur, Uttar Pradesh. </h1>
        <p>I am a recent graduate with a passion for frontend development and software development. Currently seeking opportunities to kick-start my career in the tech industry.</p>
        <div className="hero-action">
            <div className="hero-connect">
              <AnchorLink className="anchor-link" offset={50} href="#contact">
                Connect With Me
              </AnchorLink>
            </div>
            <div className="hero-resume">
                <a href={resume} style={{textDecoration:"none", color:"white"}} download>My Resume</a>
            </div>
        </div>
    </div>
  )
}

export default Hero