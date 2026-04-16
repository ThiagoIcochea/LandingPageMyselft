function Hero() {
    return (
      <section className="container py-5 text-center d-flex flex-column justify-content-center align-items-center">
  
        <h1 className="display-4 fw-bold">
          Hola, soy Thiago
        </h1>
  
        <p className="lead text-muted mt-3">
          Ingeniero de Software | Backend | Developer | Estudiante
        </p>
  
        <div className="mt-4">
          <a
            href="https://wa.link/igdfen"
            className="btn btn-primary btn-lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Contactar
          </a>
        </div>
  
      </section>
    );
  }
  
  export default Hero;