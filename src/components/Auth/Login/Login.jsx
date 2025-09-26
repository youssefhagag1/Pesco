import React, { useEffect, useRef, useState } from "react";
import LoginStyles from "./Login.module.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../../../rtk/Slices/login-slice";

function Login() {
  const location = useLocation();
  const usernameRef = useRef();
  const passwordRef = useRef();
  const dispatch = useDispatch();
  const { user, error, login } = useSelector((state) => state.login); // ✅ خدت من slice
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (error === "username or password wrong") {
      passwordRef.current.classList.add(LoginStyles.active);
      passwordRef.current.children[0].textContent = error;
    }

    if (login && user) {
      localStorage.setItem("user" , JSON.stringify(user));
      navigate(location.state?.from || "/")
    }
  }, [error, login, user]);

  const handleLogin = () => {
    if (username.trim().length === 0) {
      usernameRef.current.classList.add(LoginStyles.active);
      return;
    }
    if (password.trim().length === 0) {
      passwordRef.current.classList.add(LoginStyles.active);
      passwordRef.current.children[0].textContent = "Password is required";
      return;
    }
    dispatch(fetchUsers(`username=${username}&password=${password}`));
  };

  return (
    <div className={LoginStyles.container}>
      <div>
        <div>
          <h3>Welcome Back</h3>
          <form action="" className={LoginStyles.form}>
            <div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="username"
              />
              <div className={`${LoginStyles.required} mt-1`} ref={usernameRef}>
                <span className="text-capitalize">username is required</span>
                <span className="d-inline-block rounded-circle"> !</span>
              </div>
            </div>
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password"
              />
              <div className={`${LoginStyles.required} mt-1`} ref={passwordRef}>
                <span className="text-capitalize"></span>
                <span className="d-inline-block rounded-circle"> !</span>
              </div>
            </div>
          </form>
        </div>
        <div className={LoginStyles.done}>
          <button onClick={handleLogin}>Login</button>
          <div className={LoginStyles.signup}>
            <span>Don't Have an account?</span>
            <Link to={"/register"}> Register</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
