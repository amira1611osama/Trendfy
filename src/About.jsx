import { Link } from "react-router-dom";

function About() {
  return (
    <>
      {/* Section-1*/}
      <div className="about-sec-1 header-shift">
        <div className="container text-center p-lg-5">
          <h2 className="loratitle">About Us</h2>
          <Link to="/" className="open-sans-main">Home</Link>
          <span> / </span>
          <Link to="/about">About</Link>
        </div>
      </div>

      {/* Section-2 */}
      <div className="container about-sec-2 header-shift py-4">
        <div className="row align-items-center">
          <img
            src="/Wallpaper.jpeg"
            alt="About wallpaper"
            className="col-md-6 col-sm-12 mb-5"/>
          <div className="about-txt col-md-6 col-sm-12 span3">
            <h3>We Always Make The Best</h3>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Accusantium earum architecto sed dolore, reprehenderit non
              deleniti, ex magni obcaecati fugiat, veniam praesentium sunt
              cupiditate perspiciatis aspernatur inventore delectus
              consequuntur. Architecto sed dolore, reprehenderit non deleniti,
              ex magni obcaecati fugiat, veniam Sapiente.
            </p>
            <Link to="/contact" className="butn text-decoration-none">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
