
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {

  // VERIFY ACCOUNT DETAILS
  function handleVerify(e) {

    e.preventDefault();

    const form = e.target;

    const role = form.role.value;
    const userId = form.userId.value;
    const email = form.email.value;

    if (!userId || !email || !role) {
      alert("Please fill all details!");
      return;
    }

    alert("Details submitted. Connect backend to verify your account.");

    document.getElementById("verify-section").style.display = "none";
    document.getElementById("reset-section").style.display = "block";
  }

  // RESET PASSWORD
  function handleReset(e) {

    e.preventDefault();

    const form = e.target;

    const newPassword = form.newPassword.value;
    const confirmPassword = form.confirmPassword.value;

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must contain at least 6 characters!");
      return;
    }

    alert("Demo only: Backend password reset is not connected.");

  }

  return (
    <div className="forgot-page">

      {/* HEADER */}
      <header className="forgot-header">

        <Link to="/" className="forgot-logo">
          ⌂ Rent<span>Ease</span>
        </Link>

        <Link to="/login" className="forgot-back">
          ← Back to Login
        </Link>

      </header>

      {/* FORGOT PASSWORD CONTAINER */}
      <div className="forgot-container">

        {/* IMAGE SECTION */}
        <div className="forgot-image">

          <h1>Forgot Your Password?</h1>

          <p>
            Don't worry! Recover your RentEase account
            and find your perfect stay.
          </p>

        </div>

        {/* FORM SECTION */}
        <div className="forgot-form">

          {/* STEP 1: VERIFY ACCOUNT */}
          <div id="verify-section">

            <div className="forgot-title">
              <h2>Reset Password</h2>
              <p>Enter your registered account details.</p>
            </div>

            <form onSubmit={handleVerify}>

              {/* ACCOUNT TYPE */}
              <label>Account Type *</label>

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

              {/* EMAIL */}
              <label>Registered Email *</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your registered email"
                required
              />

              {/* CONTINUE BUTTON */}
              <button type="submit" className="reset-btn">
                Continue
              </button>

            </form>

          </div>

          {/* STEP 2: RESET PASSWORD */}
          <div id="reset-section" style={{ display: "none" }}>

            <div className="forgot-title">
              <h2>Create New Password</h2>
              <p>Enter and confirm your new password.</p>
            </div>

            <form onSubmit={handleReset}>

              {/* NEW PASSWORD */}
              <label>New Password *</label>

              <input
                type="password"
                name="newPassword"
                placeholder="Enter new password"
                minLength="6"
                required
              />

              {/* CONFIRM PASSWORD */}
              <label>Confirm New Password *</label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm new password"
                minLength="6"
                required
              />

              {/* RESET BUTTON */}
              <button type="submit" className="reset-btn">
                Reset Password
              </button>

            </form>

          </div>

          {/* LOGIN LINK */}
          <p className="back-login">
            Remember your password?
            <Link to="/login"> Login Here</Link>
          </p>

        </div>

      </div>

      {/* FOOTER */}
      <footer className="forgot-footer">
        © 2026 RentEase. All Rights Reserved.
      </footer>

    </div>
  );
}

export default ForgotPassword;
