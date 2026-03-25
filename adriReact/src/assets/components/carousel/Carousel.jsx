import React from "react";

const Carousel = () => {
  return (
    <div
      id="carouselExample"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">

        <div className="carousel-item active">
          <img
            src="https://picsum.photos/id/1018/800/400"
            className="d-block w-100"
            alt="Paisaje 1"
          />
        </div>

        <div className="carousel-item">
          <img
            src="https://picsum.photos/id/1015/800/400"
            className="d-block w-100"
            alt="Paisaje 2"
          />
        </div>

        <div className="carousel-item">
          <img
            src="https://picsum.photos/id/1019/800/400"
            className="d-block w-100"
            alt="Paisaje 3"
          />
        </div>

      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
};

export default Carousel;