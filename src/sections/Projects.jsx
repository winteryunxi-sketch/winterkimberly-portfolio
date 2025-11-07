import picture1 from '../images/proj1.png' 
import picture2 from '../images/proj2.jpg' 
import picture3 from '../images/proj2a.jpg' 
import picture4 from '../images/Proj3.png'
function Projects() {
  
  return (
    <div className="section projects container">
      <h2>Projects</h2>
      <div className="grid projects-grid">
        <article className="card project-card">
          <div className="project-media">
            <img className="project-image" src={picture1} alt="Personal Website project preview" loading="lazy" />
          </div>
          <div className="project-content">
            <h3>Personal Website</h3>
            <p>Website 
            - A personal website showcasing my background, skills, and portfolio projects, designed to highlight my experience and provide an easy way to connect.</p>
            <div className="card-actions">
              <a className="btn" href="#" target="_blank" rel="noreferrer">Live</a>
              <a className="btn" href="https://github.com/winterkimiii/Personal-Website" target="_blank" rel="noreferrer">Code</a>
            </div>
          </div>
        </article>
        <article className="card project-card">
          <div className="project-media">
            <img className="project-image" src={picture2} alt="Meme Matching Game project preview" loading="lazy" />
          </div>
          <div className="project-content">
            <h3>Meme Matching Game</h3>
            <p>Meme Matching Game
            - A web-based interactive game that combines humor and logic, where players match meme images with correct captions under time pressure, featuring dynamic scoring and responsive design.</p>
            <div className="card-actions">
              <a className="btn" href="#" target="_blank" rel="noreferrer">Live</a>
              <a className="btn" href="https://github.com/winterkimiii/Meme-Matching-Game" target="_blank" rel="noreferrer">Code</a>
            </div>
          </div>
        </article>
        <article className="card project-card">
          <div className="project-media">
            <img className="project-image" src={picture4} alt="Project three preview" loading="lazy" />
          </div>
          <div className="project-content">
            <h3>Jumbotron</h3>
            <p>Jumbotron
            - digital art gallery showcasing a striking collection of blood-inspired artworks, exploring the themes of life, vitality, and emotion through bold visual expression.</p>
            <div className="card-actions">
              <a className="btn" href="#" target="_blank" rel="noreferrer">Live</a>
              <a className="btn" href="https://github.com/RapphaEl04/Jumbotron/blob/main/index.html" target="_blank" rel="noreferrer">Code</a>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default Projects


