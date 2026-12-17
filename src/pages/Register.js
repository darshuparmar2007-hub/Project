
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Register.css";
import home1 from "./images/home1.jpg";

function Register() {

  const navigate = useNavigate();
  const location = useLocation();

  const initialRole = location.pathname.includes("seller")
    ? "Seller"
    : location.pathname.includes("finder")
    ? "Finder"
    : "";

  const captchaNumber1 = 5;
  const captchaNumber2 = 3;

  function handleRegister(e) {

    e.preventDefault();

    const form = e.target;

    const role = form.role.value;
    const name = form.name.value;
    const email = form.email.value;
    const phone = form.phone.value;
    const userId = form.userId.value;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;
    const captchaAnswer = form.captchaAnswer.value;
    const captchaChecked = form.captchaChecked.checked;

    if (!role) {
      alert("Please select Finder or Seller!");
      return;
    }

    if (phone.length !== 10) {
      alert("Please enter a valid 10-digit mobile number!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Password and Confirm Password do not match!");
      return;
    }

    if (
      !captchaChecked ||
      Number(captchaAnswer) !== captchaNumber1 + captchaNumber2
    ) {
      alert("Please complete the CAPTCHA correctly!");
      return;
    }

    alert(role + " Registration Successful! (Demo only)");

    navigate("/login");
  }

  return (
    <div className="register-page">

      {/* HEADER */}
      <header className="register-header">

        <Link to="/" className="register-logo">
          ⌂ Rent<span>Ease</span>
        </Link>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

      </header>

      {/* REGISTRATION FORM */}
      <div className="register-container">

        {/* IMAGE */}
        <div
          className="register-image"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${home1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
          }}
        >

          <div>
            <h1>Welcome to RentEase!</h1>

            <p>
              Find your perfect room, PG or hostel.
              Register today and enjoy easy accommodation searching.
            </p>
          </div>

        </div>

        {/* FORM SECTION */}
        <div className="register-form-section">

          <div className="register-title">
            <h2>Create Account</h2>
            <p>Enter your details to register.</p>
          </div>

          <form onSubmit={handleRegister}>

            {/* ROLE */}
            <label>Register As *</label>

            <select name="role" defaultValue={initialRole} required>
              <option value="">Select Account Type</option>
              <option value="Finder">Finder</option>
              <option value="Seller">Seller</option>
            </select>

            {/* NAME */}
            <label>Full Name *</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              required
            />

            {/* EMAIL */}
            <label>Email Address *</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />

            {/* PHONE */}
            <label>Mobile Number *</label>

            <input
              type="tel"
              name="phone"
              placeholder="Enter 10 digit mobile number"
              maxLength="10"
              pattern="[0-9]{10}"
              onInput={(e) => {
                e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
              }}
              required
            />

            {/* USER ID */}
            <label>User ID *</label>

            <input
              type="text"
              name="userId"
              placeholder="Create your User ID"
              required
            />

            {/* PASSWORD */}
            <label>Password *</label>

            <input
              type="password"
              name="password"
              placeholder="Create password"
              minLength="6"
              required
            />

            {/* CONFIRM PASSWORD */}
            <label>Confirm Password *</label>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              minLength="6"
              required
            />

            {/* CAPTCHA */}
            <div className="captcha-box">

              <label>CAPTCHA Verification *</label>

              <div className="captcha-question">

                {captchaNumber1} + {captchaNumber2} = ?

                <input
                  type="number"
                  name="captchaAnswer"
                  placeholder="Answer"
                  required
                />

              </div>

              <label className="captcha-check">

                <input
                  type="checkbox"
                  name="captchaChecked"
                />

                I am not a robot

              </label>

            </div>

            {/* REGISTER BUTTON */}
            <button type="submit" className="register-submit">
              Create Account
            </button>

          </form>

          <p className="login-text">
            Already have an account?
            <Link to="/login"> Login Here</Link>
          </p>

        </div>
      </div>

      {/* FOOTER */}
      <footer className="register-footer">
        © 2026 RentEase. All Rights Reserved.
      </footer>

    </div>
  );
}

export default Register;
