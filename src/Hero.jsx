import profile from "./assets/Profile  PIC.jpg"; 
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faReact, faJs, faNode, faGitAlt } from "@fortawesome/free-brands-svg-icons";

function Hero() {
  return (
    <section className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h1 className="fw-bold display-5">
            Hi, I'm <span className="text-primary">Mahmoud Elgohary</span>
          </h1>
          <p className="lead">
            Frontend Developer Full-Stack Engineer.
            I build user-friendly, modern web applications using React, Php, 
            JavaScript, and MongoDB.
          </p>

          <div className="d-flex gap-3 mt-4">
            <a className="btn btn-primary px-4 py-2">
              Download CV
            </a>

            <button className="btn btn-outline-primary px-4 py-2">
              Contact Me
            </button>
          </div>


          <div className="d-flex gap-4 mt-4 fs-1 text-primary">
            <FontAwesomeIcon icon={faReact} />
            <FontAwesomeIcon icon={faJs} />
            <FontAwesomeIcon icon={faNode} />
            <FontAwesomeIcon icon={faGitAlt} />
          </div>
        </div>

        <div className="col-md-6 text-center mt-4 mt-md-0">
          <img
            src={profile}
            alt="Profile"
            className="rounded-circle img-fluid shadow"
            style={{ width: "280px", height: "280px"}}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;