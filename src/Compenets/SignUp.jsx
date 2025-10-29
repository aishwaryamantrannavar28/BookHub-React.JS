import React from 'react';
import { Link ,useNavigate} from 'react-router-dom';

const Signup=()=> {
   const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/login'); 
  };
  return (
    <div className="auth-container">
      <h2>SignUp</h2>
      <form onSubmit={handleSignup}>
        <input type="text" placeholder="Full Name" required /><br /> <br />
        <input type="email" placeholder="Email" required /><br /> <br />
        <input type="password" placeholder="Password" required /><br /> <br />
        <button type="submit">SignUp<Link to="/Login"></Link></button>
      </form>
      <p>Already have an account?<Link to="/Login" className='a1'>Login</Link></p>
    </div>
  );
}

export default Signup;
