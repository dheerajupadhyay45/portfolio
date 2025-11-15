import React from 'react'
import './AboutMe.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_image from '../../assets/profile_image.jpg'
const AboutMe = () => {
  return (
    <div id="about" className="about">
        <div className="about-title">
            <h1>About Me</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="about-sections">
            <div className="about-left">
                <img src={profile_image} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I have a solid foundation in MERN Full-Stack and also in programming languages like C, C++ along with Data Structures and Algorithms. I am profound knowledge in databases such as MySQL, SQL, MongoDB.</p>
                    <p>My goal is to contribute to innovative projects and gain hands-on experience in building user-friendly web interfaces.</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS & JAVASCRIPT</p><hr id="hr1"/></div>
                    <div className="about-skill"><p>MERN</p><hr id="hr2"/></div>
                    <div className="about-skill"><p>C, C++</p><hr id="hr3"/></div>
                    <div className="about-skill"><p>DATA STRUCTURES</p><hr id="hr4"/></div>
                    <div className="about-skill"><p>MONGODB, MYSQL, SQL</p><hr id="hr5"/></div>
                </div>
            </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>6+</h1>
                <p>MONTHS OF EXPERIENCE</p>
            </div>
            <hr />
            <div className="about-achievement">
                <h1>12+</h1>
                <p>PROJECTS COMPLETED</p>
            </div>
        </div>
    </div>
  )
}

export default AboutMe