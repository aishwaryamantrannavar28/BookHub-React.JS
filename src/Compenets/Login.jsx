import React from 'react';
import { Link,useNavigate } from 'react-router-dom';

const Login = ()=>{
   let navigate=useNavigate()
     
   const handleLogin = (e) => {
    e.preventDefault();
    navigate('/Book');
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" required /><br /> <br />
        <input type="password" placeholder="Password" required /><br /> <br />
        <button type="submit">Login</button>
      </form>
      <p>Don't have an account?<Link className="a1" to="/SignUp">SignUp</Link></p>
    </div>
  );
}

export default Login;
