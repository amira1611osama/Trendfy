import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShopify,
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";
import {
  faLocationDot,
  faEnvelope,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <footer className="py-5 header-shift mt-4">
      <div className="container">
        {/* Subscribe Section */}
        <div className="row box-footer align-items-center p-3 mb-4 flex-wrap">
          <div className="col-md-5 col-12 mb-3 mb-md-0">
            <h3><FontAwesomeIcon icon={faShopify}/> Trendfy</h3>
          </div>
          <div className="col-md-4 col-12 mb-3 mb-md-0">
            <input
              type="text"
              placeholder="Your email"
              className="input-email w-100"
            />
          </div>
          <div className="col-md-3 col-12">
            <button className="butn w-100">Subscribe</button>
          </div>
        </div>

        {/* Footer Links */}
        <div className="row">
          <div className="col-md-3 col-12 mb-4">
            <h4>Links</h4>
            <div className="links-footer d-flex flex-column gap-2">
              <NavLink to="/">Home</NavLink>
              <NavLink to="products">Shop</NavLink>
              <NavLink to="about">About</NavLink>
              <NavLink to="contact">Contact</NavLink>
              <NavLink to="cart">Cart</NavLink>
            </div>
          </div>

          <div className="col-md-5 col-12 mb-4">
            <h4>Working Hours</h4>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. In, quae?</p>
            <p>Mon-Fri 8:00AM-10:00PM</p>
            <p>Sat-Sun 9:00AM-10:00PM</p>
          </div>

          <div className="col-md-4 col-12 mb-4 right-row-footer">
            <h4>Get In Touch</h4>
            <p><FontAwesomeIcon icon={faLocationDot} />: Nasr City</p>
            <p>
              <FontAwesomeIcon icon={faEnvelope} /> : 
              <a href="mailto:amira1611osama@gmail.com" className="ms-1">amira@gmail.com</a>
            </p>
            <p>
              <FontAwesomeIcon icon={faPhone} /> : 
              <a href="tel:+21028505400" className="ms-1">01028505400</a>
            </p>

            <div className="icons-footer d-flex gap-2 flex-wrap mt-3">
              <div className="circle-icon">
                <a href="https://www.facebook.com/share/1Ayznqb9Y5/" target="_blank">
                  <FontAwesomeIcon icon={faFacebookF} />
                </a>
              </div>
              <div className="circle-icon">
                <a href="https://www.instagram.com/amiira._osama?igsh=MTEwMThqbWxoeXJmbw==" target="_blank">
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
              </div>
              <div className="circle-icon">
                <a href="https://www.linkedin.com/in/amira-osama-1611mira" target="_blank">
                  <FontAwesomeIcon icon={faLinkedinIn} />
                </a>
              </div>
              <div className="circle-icon">
                <a href="https://github.com/amira1611osama" target="_blank">
                  <FontAwesomeIcon icon={faGithub} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <hr />
        <p className="text-center">by Amira Osama</p>
      </div>
    </footer>
  );
}

export default Footer;
