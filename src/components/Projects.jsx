function Projects() {
   return (
     <section className="container py-5">
 
       <h2 className="text-center mb-5 fw-bold">
         Mis Proyectos
       </h2>
 
       <div className="row g-4">
 
   
         <div className="col-md-6">
           <div className="card project-card h-100 shadow-sm border-0">
 
             <img
               src="https://blogs.ucontinental.edu.pe/wp-content/uploads/2021/02/que-hace-la-sunat-y-por-que-muchas-personas-le-temen-universidad-continental-696x392.jpg" 
               className="card-img-top"
               alt="Proyecto SUNAT"
               width="100%"
               height="300px"
             />
 
             <div className="card-body">
               <h5 className="card-title fw-bold">
                 Rediseño de la SUNAT
               </h5>
 
               <p className="card-text text-muted">
                 Modernización de la interfaz enfocada en mejorar la experiencia de usuario,
                 optimizando navegación y accesibilidad.
               </p>
 
               <button className="btn btn-outline-primary btn-sm">
                 Ver más
               </button>
             </div>
 
           </div>
         </div>
 
         <div className="col-md-6">
           <div className="card project-card h-100 shadow-sm border-0">
 
             <img
               src="https://static.wikia.nocookie.net/videojuego/images/7/74/Ms.jpeg/revision/latest/scale-to-width-down/1200?cb=20140609145003"
               className="card-img-top"
               alt="Proyecto Microsoft"
               width="100%"
               height="300px"
             />
 
             <div className="card-body">
               <h5 className="card-title fw-bold">
                 Colaboración con Microsoft
               </h5>
 
               <p className="card-text text-muted">
                 Desarrollo de soluciones backend escalables en entornos corporativos
                 con foco en rendimiento y arquitectura.
               </p>
 
               <button className="btn btn-outline-primary btn-sm">
                 Ver más
               </button>
             </div>
 
           </div>
         </div>
 
       </div>
 
     </section>
   );
 }
 
 export default Projects;