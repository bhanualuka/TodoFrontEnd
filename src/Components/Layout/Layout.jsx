import { Outlet } from "react-router-dom";
import NavBar from "../User/NavBar/NavBar";
import axios from "axios";
import { BASE_URL } from "../../utilis/Constants/constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../../utilis/RTK/Slices/userSlice";

const Layout = () => {
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);

  const fetchUser = async () => {
    try {
      const res = await axios.get(BASE_URL + "profile/view", {
        withCredentials: true,
      });
      console.log(res);

      dispatch(addUser(res.data.data));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (!user || !user.firstName) {
      fetchUser();
    }
  }, []);

  return (
    <div>
      <NavBar />
      <Outlet />
    </div>
  );
};

export default Layout;
