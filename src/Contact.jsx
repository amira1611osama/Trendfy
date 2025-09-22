import { useState } from "react";

function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let newErrors = {};
    const nameRegex = /^[A-Za-z]+$/;

    if (firstName.trim().length < 3) {
      newErrors.firstName = "First Name must be at least 3 characters.";
    } else if (!nameRegex.test(firstName.trim())) {
      newErrors.firstName = "First Name must contain letters only.";
    }

    if (lastName.trim().length < 3) {
      newErrors.lastName = "Last Name must be at least 3 characters.";
    } else if (!nameRegex.test(lastName.trim())) {
      newErrors.lastName = "Last Name must contain letters only.";
    }

    if (!email.includes("@")) {
      newErrors.email = "Please enter a valid email.";
    }

    if (message.trim().length < 5) {
      newErrors.message = "Message must be at least 5 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert("Form submitted successfully!");
    }
  };

  return (
    <div className="container header-shift d-flex justify-content-center align-items-center vh-100 my-4">
      <div className="row contact-box w-100 w-md-75 px-3 px-md-0">
        <div className="col-md-5 contact-left d-none d-md-block">
          <img src="/tree.png" alt="tree" className="img-fluid" />
        </div>
        <div className="col-md-7 p-4 p-md-5 align-content-center">
          <h2 className="mb-4 mb-md-5 fw-bold loratitle fs-4 text-center text-md-start">
            CONTACT
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="row mb-3">
              <div className="col-12 col-md-6 mb-3 mb-md-0">
                <input
                  type="text"
                  className="form-control border-0 border-bottom"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                {errors.firstName && (
                  <small className="text-danger">{errors.firstName}</small>
                )}
              </div>
              <div className="col-12 col-md-6">
                <input
                  type="text"
                  className="form-control border-0 border-bottom"
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
                {errors.lastName && (
                  <small className="text-danger">{errors.lastName}</small>
                )}
              </div>
            </div>
            <div className="mb-3">
              <input
                type="email"
                className="form-control border-0 border-bottom"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && (
                <small className="text-danger">{errors.email}</small>
              )}
            </div>
            <div className="mb-3">
              <textarea
                className="form-control border-0 border-bottom"
                placeholder="Message"
                rows="3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
              {errors.message && (
                <small className="text-danger">{errors.message}</small>
              )}
            </div>
            <button type="submit" className="btn btn-custom w-100 w-md-auto">
              SEND
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
