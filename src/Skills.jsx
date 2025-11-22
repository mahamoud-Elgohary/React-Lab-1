import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faReact, faJs, faHtml5, faCss3, faBootstrap, faPython, faGitAlt } from "@fortawesome/free-brands-svg-icons";

function Skills() {
  return (
    <section className="container py-5">
      <h2 className="fw-bold mb-4 text-center">Skills</h2>

      <div className="row g-4">
        
        <div className="col-md-3 col-6 text-center">
          <FontAwesomeIcon icon={faReact} className="fs-1 text-primary" />
          <p className="mt-2 fw-semibold">React</p>
          <div className="progress">
            <div className="progress-bar w-75"></div>
          </div>
        </div>

        <div className="col-md-3 col-6 text-center">
          <FontAwesomeIcon icon={faJs} className="fs-1 text-warning" />
          <p className="mt-2 fw-semibold">JavaScript</p>
          <div className="progress">
            <div className="progress-bar w-75"></div>
          </div>
        </div>

        <div className="col-md-3 col-6 text-center">
          <FontAwesomeIcon icon={faHtml5} className="fs-1 text-danger" />
          <p className="mt-2 fw-semibold">HTML</p>
          <div className="progress">
            <div className="progress-bar w-100"></div>
          </div>
        </div>

        <div className="col-md-3 col-6 text-center">
          <FontAwesomeIcon icon={faCss3} className="fs-1 text-info" />
          <p className="mt-2 fw-semibold">CSS</p>
          <div className="progress">
            <div className="progress-bar w-75"></div>
          </div>
        </div>

      </div>

      {/* Second row */}
      <div className="row g-4 mt-2">

        <div className="col-md-3 col-6 text-center">
          <FontAwesomeIcon icon={faBootstrap} className="fs-1 text-purple" />
          <p className="mt-2 fw-semibold">Bootstrap</p>
          <div className="progress">
            <div className="progress-bar w-75"></div>
          </div>
        </div>

        <div className="col-md-3 col-6 text-center">
          <FontAwesomeIcon icon={faJs} className="fs-1 text-secondary" />
          <p className="mt-2 fw-semibold">Php</p>
          <div className="progress">
            <div className="progress-bar w-50"></div>
          </div>
        </div>

        <div className="col-md-3 col-6 text-center">
          <FontAwesomeIcon icon={faGitAlt} className="fs-1 text-dark" />
          <p className="mt-2 fw-semibold">Git</p>
          <div className="progress">
            <div className="progress-bar w-75"></div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;
