import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="section-1 header-shift container row align-items-center">
      <div className="content-sec1 col-md-12 col-lg-6 mb-4 mb-lg-0">
        <h2 className="loratitle">Elevate Your Style</h2>
        <p>
          Discover the latest trends and timeless classics in fashion and
          lifestyle, with carefully curated collections that blend elegance,
          comfort, and style for every occasion.
        </p>
        <Link to="products" className="butn text-decoration-none">
          Shop Now
        </Link>
      </div>

      <div className="col-md-12 col-lg-6 text-center">
        <div className="box mb-3"></div>
        <img src="hero.png" alt="Hero" className="img-fluid" />
      </div>
    </div>
  );
}
export default Hero;
