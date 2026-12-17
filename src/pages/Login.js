
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const captchaNumber1 = 4;
  const captchaNumber2 = 3;

  function handleLogin(e) {

    e.preventDefault();

    const form = e.target;

    const role = form.role.value;
    const userId = form.userId.value;
    const password = form.password.value;
    const captchaAnswer = form.captchaAnswer.value;
    const captchaChecked = form.captchaChecked.checked;

    if (!role) {
      alert("Please select Finder or Seller!");
      return;
    }

    if (!captchaChecked || Number(captchaAnswer) !== captchaNumber1 + captchaNumber2) {
      alert("Please complete CAPTCHA correctly!");
      return;
    }

    alert("Login Successfully");

    if (role === "Finder") {
      navigate("/finder-dashboard");
    } 
    else if (role === "Seller") {
      navigate("/seller-dashboard");
    }
  }

  // SHOW / HIDE PASSWORD
  function togglePassword() {

    const passwordInput = document.getElementById("password");
    const passwordButton = document.getElementById("showPassword");

    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      passwordButton.innerText = "Hide";
    } 
    else {
      passwordInput.type = "password";
      passwordButton.innerText = "Show";
    }
  }

  return (
    <div className="login-page">

      {/* HEADER */}
      <header className="login-header">

        <Link to="/" className="login-logo">
          ⌂ Rent<span>Ease</span>
        </Link>

        <Link to="/" className="login-home">
          ← Back to Home
        </Link>

      </header>

      {/* LOGIN CONTAINER */}
      <div className="login-container">

        {/* IMAGE SECTION */}
        <div className="login-image">

          <div className="login-image-content">

            <h1>Welcome Back!</h1>

            <p>
              Find your perfect room, PG or hostel
              with RentEase.
            </p>

            <div className="login-features">
              <p>✔ Verified Properties</p>
              <p>✔ Easy Booking</p>
              <p>✔ Affordable Rent</p>
            </div>

          </div>

        </div>

        {/* FORM SECTION */}
        <div className="login-form-section">

          <div className="login-title">
            <h2>Login Account</h2>
            <p>Enter your details to access your account.</p>
          </div>

          <form onSubmit={handleLogin}>

            {/* ROLE */}
            <label>Login As *</label>

            <select name="role" required>
              <option value="">Select Account Type</option>
              <option value="Finder">Finder</option>
              <option value="Seller">Seller</option>
            </select>

            {/* USER ID */}
            <label>User ID *</label>

            <input
              type="text"
              name="userId"
              placeholder="Enter your User ID"
              required
            />

            {/* PASSWORD */}
            <label>Password *</label>

            <div className="password-wrapper">

              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your Password"
                required
              />

              <button
                type="button"
                id="showPassword"
                className="show-password"
                onClick={togglePassword}
              >
                Show
              </button>

            </div>

            {/* FORGOT PASSWORD */}
            <div className="forgot-password">

              <Link to="/forgot-password">
                Forgot Password?
              </Link>

            </div>

            {/* CAPTCHA */}
            <div className="login-captcha">

              <label>CAPTCHA Verification *</label>

              <div className="captcha-question">

                <span>
                  {captchaNumber1} + {captchaNumber2} = ?
                </span>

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

            {/* LOGIN BUTTON */}
            <button type="submit" className="login-submit">
              Login
            </button>

          </form>

          {/* REGISTER LINK */}
          <p className="register-text">
            Don't have an account?
            <Link to="/register"> Register Now</Link>
          </p>

        </div>

      </div>

      {/* FOOTER */}
      <footer className="login-footer">
        © 2026 RentEase. All Rights Reserved.
      </footer>

    </div>
  );
}

export default Login;
