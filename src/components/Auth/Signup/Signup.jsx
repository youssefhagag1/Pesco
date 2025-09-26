import React, { useEffect, useRef, useState } from 'react'
import SignupStyles from "./Signup.module.css"
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../../rtk/Slices/login-slice';
function Signup() {
  const nameRef = useRef();
  const usernameRef = useRef();
  const emailRef = useRef();
  const genderRef = useRef();
  const passwordRef = useRef();
  const passwordConfirmationRef = useRef();
  const [name , setName] = useState("");
  const [username , setUsername] = useState("");
  const [email , setEmail] = useState("");
  const [gender , setGender] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfimation] = useState("");
  const {user} = useSelector(state => state.login);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    if(user){
      localStorage.setItem("user" , JSON.stringify(user));
      navigate("/")
    }
  } , [user])
  const handleSignup = async _ => {
    const regx = /\w+@\w+\.\w+/;
    if(name.length === 0){
      nameRef.current.setAttribute("class" , "form-control shadow-0 rounded-0  border-danger is-invalid");
      return;
    }
    if(username.length === 0){
      usernameRef.current.setAttribute("class" , "form-control rounded-0 shadow-0  border-danger is-invalid");
      return;
    }
    if(email.length === 0 || !regx.test(email)){
      emailRef.current.setAttribute("class" , "form-control rounded-0 shadow-0  border-danger is-invalid");
      return;
    }
    if(gender.length === 0){
      genderRef.current.setAttribute("class" , "form-control rounded-0 shadow-0 border-danger is-invalid");
      return;
    }
    if(password.length < 8){
      passwordRef.current.setAttribute("class" , "form-control rounded-0 shadow-0 border-danger is-invalid");
      return;
    }
    if(passwordConfirmation != password){
      passwordConfirmationRef.current.setAttribute("class" , "form-control shadow-0 rounded-0  border-danger is-invalid");
      return;
    }
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/users?email=${email}&password=${password}`);
    console.log(res.data)
    if(res.data.length === 0){
      const now = new Date();
      const creationAt = now.toISOString();  
      const updatedAt = now.toISOString();
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/users` , {
        name,
        email,
        password,
        username,
        role : "customer",
        avatar : gender === "male" ? "https://cdn-icons-png.flaticon.com/128/6997/6997674.png" : "https://cdn-icons-png.flaticon.com/128/3736/3736493.png",
        creationAt,
        updatedAt
      })
      dispatch(login(res.data))
    }else{
      emailRef.current.setAttribute("class" , "form-control rounded-0  border-danger is-invalid");
      passwordRef.current.setAttribute("class" , "form-control rounded-0  border-danger is-invalid");
    }
    } 
  return (
    <div className={SignupStyles.container}>
      <div>
          <div>
                  <h3>New Account</h3>
                  <form action="" className={SignupStyles.form}>
                        <input type="text" placeholder='Name' ref={nameRef}   value={name} onChange={(e) => setName(e.target.value.trim())}/>
                        <input type="text" placeholder='username' ref={usernameRef} value={username} onChange={e => setUsername(e.target.value.trim())} />
                        <input type="text" placeholder='Email' ref={emailRef} value={email} onChange={e => setEmail(e.target.value.trim())}/>
                        <select ref={genderRef} value={gender} onChange={e => setGender(e.target.value)}>
                          <option value="">Select gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                        </select>
                        <input type="password" placeholder="password" ref={passwordRef}  value={password} onChange={e => setPassword(e.target.value.trim())}/>
                        <input type="password" placeholder='confirm password' ref={passwordConfirmationRef}  value={passwordConfirmation} onChange={e => setPasswordConfimation(e.target.value.trim())}/>
                  </form>
          </div>
          <div className={SignupStyles.done}>
                <button onClick={handleSignup}>Sign Up</button>
                <div className={SignupStyles.login}>
                  <span>Have an account?</span>
                  <Link to={"/login"}> Login</Link>
                </div>
          </div>
      </div>
    </div>
  )
}

export default Signup
