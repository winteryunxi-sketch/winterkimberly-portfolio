
import { useState } from 'react'
import profile from '../images/kimprofile.png' 

function Home() {
  const [showBio, setShowBio] = useState(false)

  return (
    <div className="section home container">
      <div className="home-content">
        <div className="profile-circle">
          <img src={profile} alt="Profile" />
        </div>

        <div className="card info-card">
          <h2>Kristine Kimberly L. Gallo</h2>
          <p className="info-item">Birthdate: April 9, 2004</p>
          <p className="info-item">Occupation: Student</p>
          <button className="btn see-more-btn" onClick={() => setShowBio(!showBio)}>
            See More
          </button>
        </div>
      
        {showBio && (
          <div className="card bio-card">
            <h3>Bio</h3>
            <p className="lead">
              A passionate Computer Science student who loves exploring technology, 
              solving problems, and building creative digital experiences. Always 
              eager to learn and innovate through code.
            </p>
          </div>
        )}

        <div className="card badges-card">
          <div className="badges-container">
            <span className="badge">Programmer</span>
            <span className="badge">Designer</span>
            <span className="badge">Traveler</span>
          </div>
        </div>

        <div className="card cta-row">
          <a className="btn primary" href="#projects">View Projects</a>
          <a className="btn" href="#contact">Contact Me</a>
        </div>
      </div>
    </div>
  )
}

export default Home


