import React from 'react'
import './MyWork.css'
import my_work_data from '../../assets/mywork_data'
import theme_pattern from '../../assets/theme_pattern.svg'
import arrow_icon from '../../assets/arrow_icon.svg'
const MyWork = () => {
  return (
    <div id="portfolio" className="my-work">
      <div className="mywork-title">
        <h1>My Projects</h1>
        <img src={theme_pattern} alt="Theme Pattern" />
      </div>
      <div className="mywork-container">
        {my_work_data.map((work, index) => (
          <div key={index} className="project-item">
            <img src={work.w_img} alt={work.w_name} />
            <div className="projec-feature">
              <p className="project-name">{work.w_name}</p>
              <button type="submit"><a href={work.href} target="_blank">Read More</a></button>
            </div>
            <p className="project-decription">{work.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyWork
