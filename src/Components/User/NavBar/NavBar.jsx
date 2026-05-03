import { useDispatch, useSelector } from "react-redux";
import "./NavBar.css";
import { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../../utilis/Constants/constants";
import { useNavigate } from "react-router-dom";
import { removeUser } from "../../../utilis/RTK/Slices/userSlice";

const NavBar = () => {
  const [menu, setMenu] = useState(false);
  const dispatch = useDispatch();
  const user = useSelector((store) => store?.user);
  console.log(user);
  const firstName = user?.firstName;

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "logout",
        {},
        {
          withCredentials: true,
        },
      );
      dispatch(removeUser());
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <div className="navbar">
        <div className="nav-left">
          <h2>Todo</h2>
        </div>

        <div className="nav-right">
          <span className="welcome-text">
            Welcome, <b>{firstName}</b>
          </span>

          <img
            src={"https://cdn-icons-png.flaticon.com/512/149/149071.png"}
            alt="user"
            className="profile-img"
            onClick={() => setMenu((value) => !value)}
          />
        </div>

        {menu && (
          <div className="dropdown">
            <p className="dropdown-item">Settings</p>
            <p className="dropdown-item" onClick={handleLogout}>
              Logout
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default NavBar;
