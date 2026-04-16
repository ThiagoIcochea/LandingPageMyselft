function Navbar() {
    return (
      <nav className="navbar navbar-expand-lg modern-navbar px-4 w-100">
  
        <a className="navbar-brand fw-bold text-soft" href="#">
          Thiago.dev.ux
        </a>
  
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
  
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav gap-2">
  
            <li className="nav-item">
              <a className="nav-link text-soft" href="#hero">Inicio</a>
            </li>
  
            <li className="nav-item">
              <a className="nav-link text-soft" href="#about">Sobre mí</a>
            </li>
  
            <li className="nav-item">
              <a className="nav-link text-soft" href="#contact">Contacto</a>
            </li>
  
          </ul>
        </div>
  
      </nav>
    );
  }
  
  export default Navbar;