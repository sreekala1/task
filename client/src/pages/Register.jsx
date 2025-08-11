import React from 'react'
import { Link } from 'react-router-dom'
const register = () => {
    return (
        <div>
            <fieldset className="fieldset">
                <legend className="fieldset-legend">User name</legend>
                <input type="text" className="input" placeholder="Username" />
            </fieldset>
            <fieldset className="fieldset">
                <legend className="fieldset-legend">Email</legend>
                <input type="email" className="input" placeholder="email" />
            </fieldset>
            <fieldset className="fieldset">
                <legend className="fieldset-legend">Password</legend>
                <input type="password" className="input" placeholder="password" />
            </fieldset>
            <fieldset className="fieldset">
                <legend className="fieldset-legend">Confirm Password</legend>
                <input type="password" className="input" placeholder="Confirm Password" />
            </fieldset>
            <p>Dont have account?<Link to="/login">Login</Link></p>
            <button className="btn btn-primary">Register</button>
        </div>
    )
}

export default register
