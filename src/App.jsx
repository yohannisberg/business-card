
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { faSquareFacebook } from '@fortawesome/free-brands-svg-icons';
import { faSquareInstagram } from '@fortawesome/free-brands-svg-icons';
import { faGithubAlt } from '@fortawesome/free-brands-svg-icons';

import './App.css';

function App() {

  return (
    <>
      <main>
        <div className="wrapper">
          <div className="img-wrapper">
            <img src="profile.JPG" alt="John DAgostino" />
          </div>

          <div className="top-text-wrapper">
            <h1>John D'Agostino</h1>
            <h2>Frontend Developer</h2>
            <p className="website">johndagostino.com</p>
          </div>

          <div className="contact-cta-wrapper">
            <button><FontAwesomeIcon icon={faEnvelope} /> Email</button>
            <button><FontAwesomeIcon icon={faLinkedinIn} /> LinkedIn</button>
          </div>

          <div className="main-text-wrapper">
            <div>
              <h3>About</h3>
              <p>I am a frontend developer with a particular interest in making things simple and automating daily tasks. I try to keep up with security and best practices, and am always looking for new things to learn.</p>
            </div>

            <div>
              <h3>Interests</h3>
              <p>Food expert. Music scholar. Reader. Internet fanatic. Bacon buff. Entrepreneur. Travel geek. Pop culture ninja. Coffee fanatic.</p>
            </div>
          </div>

          <footer>
            <div className="icon">
              <FontAwesomeIcon icon={faSquareFacebook} />
            </div>
            <div className="icon">
              <FontAwesomeIcon icon={faSquareInstagram} />
            </div>
            <div className="icon">
              <FontAwesomeIcon icon={faGithubAlt} />
            </div>
          </footer>

        </div>
      </main>
    </>
  )
}

export default App
