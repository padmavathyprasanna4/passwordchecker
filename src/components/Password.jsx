import { useState } from "react";
import "./Password.css";

function Password() {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");
  const [missingConditions, setMissingConditions] = useState([]);
  const [strengthMessage, setStrengthMessage] = useState(""); // Store the success message
  const [showPopup, setShowPopup] = useState(false); // To control the visibility of the popup
  const [popupMessage, setPopupMessage] = useState(""); // Message to show in the popup

  const checkPasswordStrength = (password) => {
    const conditions = {
      uppercase: /[A-Z]/,
      lowercase: /[a-z]/,
      number: /[0-9]/,
      symbol: /[!@#$%^&*(),.?":{}|<>]/,
    };

    const missing = [];

    for (const condition in conditions) {
      if (!conditions[condition].test(password)) {
        missing.push(condition); // Add missing condition to the list
      }
    }

    setMissingConditions(missing); // Update missing conditions state

    let strengthLevel = "Weak";
    if (password.length >= 8) {
      if (missing.length === 0) {
        strengthLevel = "Strong";
        setStrengthMessage("Your password is strong!");
      } else if (missing.length === 1) {
        strengthLevel = "Medium";
        setStrengthMessage("Your password is medium. Add more variety!");
      }
    }

    setStrength(strengthLevel); // Set final strength level
  };

  const handlePasswordChange = (event) => {
    const newPassword = event.target.value;
    setPassword(newPassword); // Update password input
    checkPasswordStrength(newPassword); // Check strength whenever the password changes
  };

  // Trigger the popup when the user clicks the button
  const handleSetPassword = () => {
    if (strength === "Strong") {
      setPopupMessage("Your password is set correctly!");
      setShowPopup(true);
    } else {
      setPopupMessage("Your password is not strong enough. Please improve it.");
      setShowPopup(true);
    }
  };

  // Close the popup
  const closePopup = () => {
    setShowPopup(false);
  };

  // Reset the password input and other states
  const handleReset = () => {
    setPassword(""); // Clear the password input
    setStrength(""); // Reset strength
    setMissingConditions([]); // Reset missing conditions
    setStrengthMessage(""); // Clear the strength message
    setShowPopup(false); // Hide the popup
  };

  return (
    <div className="Password">
      <h2>Password Strength Checker</h2>
      <input
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={handlePasswordChange}
        className="password-input"
      />
      <div className="password-strength">
        <h3>Password Strength: {strength}</h3>
        {strength === "Weak" && (
          <p>Your password is too weak. Try adding more characters and variety.</p>
        )}
        {strength !== "Weak" && (
          <>
            <h4>{strengthMessage}</h4>
            <h4>Missing Conditions:</h4>
            <ul>
              {missingConditions.map((condition, index) => (
                <li key={index}>{condition}</li>
              ))}
            </ul>
          </>
        )}
      </div>
      <button onClick={handleSetPassword} className="set-password-btn">
        Set Password
      </button>
      <button onClick={handleReset} className="reset-btn">
        Reset
      </button>

      {/* Popup Modal */}
      {showPopup && (
        <div className="popup">
          <div className="popup-content">
            <span
              className="close-btn"
              onClick={closePopup}
            >
              &times;
            </span>
            <h4>{popupMessage}</h4>
            {strength !== "Strong" && (
              <div>
                <h5>Missing Conditions:</h5>
                <ul>
                  {missingConditions.map((condition, index) => (
                    <li key={index}>{condition}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Password;
