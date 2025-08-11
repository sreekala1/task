import React, { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom' 
import axios from 'axios';
const login = () => {
    const navigate= useNavigate();
    const api_domain = import.meta.env.VITE_API_DOMAIN;
    const[data,setData]=useState({
        email: '',
        password:''})

    const changeHandler=(e)=>{
        const tempData={...data}
        tempData[e.target.name]=e.target.value
        setData(tempData)

        }
    const loginHandler=(event)=>{
        event.preventDefault();
        axios.post(`${api_domain}/api/user/login`, data)
        .then(response => { 
            localStorage.setItem('token', response.data.token)
            alert("loggd in successfully");
            navigate("/")
            // Redirect or perform other actions after successful login
        }).catch(error => {
            console.error("There was an error logging in!", error); })
        }
        // Add login logic here, e.g., API call to authenticate user
  return (
    <div>
       <div>
        <form onSubmit={loginHandler}>
            <fieldset className="fieldset">
                <legend className="fieldset-legend">Email</legend>
                <input type="email" className="input" placeholder="email" name='email' onChange={changeHandler} value={data.email}/>
            </fieldset>
            <fieldset className="fieldset">
                <legend className="fieldset-legend">Password</legend>
                <input type="password" className="input" placeholder="password" name="password" onChange={changeHandler} value={data.password}/>
            </fieldset>
             <p>Dont have account?<Link to="/register">Register</Link></p>
            <button className="btn btn-primary">Login</button>
        
        </form>
        </div>
    </div>
  )
}

export default login
