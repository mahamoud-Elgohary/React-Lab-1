import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-4">
      <h5 className="fw-bold">Mahmoud Elgohary</h5>

      <div className="d-flex justify-content-center gap-4 fs-3 my-3">
        <a href="#" className="text-white"><FontAwesomeIcon icon={faGithub} /></a>
        <a href="#" className="text-white"><FontAwesomeIcon icon={faLinkedin} /></a>
      </div>

      <p className="mb-0">© 2025 Mahmoud Elgohary — All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
