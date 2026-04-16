import thiagoImg from "../assets/Thiago.jpeg";

function About() {
    return (
      <section className="container py-5">
        <div className="row align-items-center">
  
         
          <div className="col-md-6">
            <h2 className="mb-3">Sobre mí</h2>
            <p className="lead">
              Soy ingeniero de software especializado en desarrollo backend.
            </p>
            <p>
              Trabajo principalmente con tecnologías como Spring Boot, Java, C# y C++, 
              creando soluciones robustas, escalables y eficientes.
            </p>
  
            <div className="mt-3">
              <span className="badge bg-primary me-2">Java</span>
              <span className="badge bg-success me-2">Spring Boot</span>
              <span className="badge bg-dark me-2">C#</span>
              <span className="badge bg-secondary">C++</span>
            </div>
          </div>
  
         
          <div className="col-md-6 text-center">
            <img
              src={thiagoImg}
              alt="Perfil"
              className="img-fluid rounded shadow"
            />
          </div>
  
        </div>
      </section>
    );
  }
  
  export default About;