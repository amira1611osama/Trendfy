import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="container d-flex justify-content-center align-items-center py-5" style={{ minHeight: "80vh" }}>
      <div
        className="card p-5 text-center"
        style={{ maxWidth: "500px", width: "100%" }}
      >
        <h2 className="text-success mb-3 fs-5 fs-md-4">Completed successfully 🎉</h2>
        <p>Thank you for your purchase!</p>

        <Link to="/" className="btn butn mt-3 w-100 w-md-auto">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Success;
