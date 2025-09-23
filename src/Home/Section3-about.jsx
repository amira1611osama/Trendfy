import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTags,
  faRankingStar,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";

function Section3() {
  return (
    <section className="section-2 my-4 py-5">
      <div className="container">
        <h3 className="loratitle pb-3 text-center">Why choosing us</h3>
        <div className="row justify-content-around">
          <div className="col-12 col-md-4 mb-3 d-flex justify-content-center">
            <div className="card p-2 w-100">
              <FontAwesomeIcon icon={faTags} size="2x" className="mt-2" />
              <div className="card-body text-center">
                <h5 className="card-title">Our prices are affordable</h5>
                <p className="card-text">
                  The advantage of hiring a workspace with us is that it gives
                  you comfortable service and all-around facilities
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4 mb-3 d-flex justify-content-center">
            <div className="card p-2 w-100">
              <FontAwesomeIcon
                icon={faRankingStar}
                size="2x"
                className="mt-2"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Top rated services</h5>
                <p className="card-text">
                  The advantage of hiring a workspace with us is that it gives
                  you comfortable service and all-around facilities
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4 mb-3 d-flex justify-content-center">
            <div className="card p-2 w-100">
              <FontAwesomeIcon icon={faTruck} size="2x" className="mt-2" />
              <div className="card-body text-center">
                <h5 className="card-title">Fast delivery</h5>
                <p className="card-text">
                  The advantage of hiring a workspace with us is that it gives
                  you comfortable service and all-around facilities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section3;
