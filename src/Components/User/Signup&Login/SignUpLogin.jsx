import { useState } from "react";
import "./SignUpLogin.css";
import axios from "axios";
import { BASE_URL } from "../../../utilis/Constants/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../../../utilis/RTK/Slices/userSlice";
import { useLocation, useNavigate } from "react-router-dom";

const SignUpLogin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSignUp = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "signUp",
        {
          firstName,
          lastName,
          emailId,
          password,
        },
        {
          withCredentials: true,
        },
      );

      console.log(res.data.Userdata);
      dispatch(addUser(res.data.Userdata));
      navigate(location.state?.from?.pathname || "/todo");
    } catch (err) {
      console.log(err.message);
    }
  };

  const handleSignIn = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "login",
        { emailId, password },
        {
          withCredentials: true,
        },
      );
      dispatch(addUser(res.data.Userdata));
      navigate(location.state?.from?.pathname || "/todo");
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h3 className="subtitle">Hey there,</h3>
        <h2> {isLoggedIn ? "SignIn" : "SignUp"} </h2>

        {/* <form onSubmit={handleSubmit}> */}
        {!isLoggedIn && (
          <>
            <div className="input-group">
              <input
                type="text"
                name="firstName"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
            <div className="input-group">
              <input
                type="text"
                name="lastName"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>{" "}
          </>
        )}

        <div className="input-group">
          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
          />
        </div>

        <div className="input-group">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          className="signup-btn"
          onClick={isLoggedIn ? handleSignIn : handleSignUp}
        >
          {isLoggedIn ? "SignIn" : "SignUp"}
        </button>
        {/* </form> */}

        <p
          className="login-text"
          onClick={() => setIsLoggedIn((value) => !value)}
        >
          {isLoggedIn ? "New To Account ?" : " Already have an account?"}
          <span> {isLoggedIn ? "Sign Up" : "Sign In"} </span>
        </p>
      </div>
    </div>
  );
};

export default SignUpLogin;
