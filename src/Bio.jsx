function Bio() {
    const myskills = ['HTML','CSS','JS','REACT','PHP','GIT','REST-API']
  return (
    <section className="container py-5">
      <h2 className="fw-bold mb-4 text-center">About Me</h2>

      <div className="row g-4">
        <div className="col-md-7">
          <div className="p-4 bg-light rounded shadow-sm">
            <p>
              I'm a motivated developer learning full-stack technologies and building 
              real projects with React, PHP, Java, and MongoDB.
            </p>
            <p>
              <strong>Strengths:</strong>
              <ul>
                <li>Fast learner</li>
                <li>Problem solver</li>
                <li>Consistent learner</li>
                <li>Strong communication </li>
              </ul>
            </p>
          </div>
        </div>

        <div className="col-md-5">
          <ul className="list-group shadow-sm">
            <li className="list-group-item">FUll Stack Developer</li>
            <li className="list-group-item">Learned HTML, CSS, JS</li>
            <li className="list-group-item">Built React projects</li>
            <li className="list-group-item">Learning Node</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Bio;
