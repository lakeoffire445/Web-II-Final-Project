import React from "react";

export default function Hero() {
  return (
    <section className="container mt-4">
      <div
        id="carouselExample"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="3000" 
        data-bs-pause="hover"  
        data-bs-wrap="true"    
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="/images/home.jpg" className="d-block w-100" alt="Home" />
          </div>
          <div className="carousel-item">
            <img src="/images/onacid.jpg" className="d-block w-100" alt="On Acid" />
          </div>
          <div className="carousel-item">
            <img src="/images/grunchiez.jpeg" className="d-block w-100" alt="Grunchiez" />
          </div>
        </div>

        
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </section>
  );
}
