import { useContext, useRef, useState } from 'react'
import './style.css'
import { Context } from './SideBarForm';
import { useNavigate } from 'react-router-dom';
export default function FormLogin() {
    const email = useRef(null);
  const password = useRef(null);
  const isChecked = useRef(null);
  const [errors, setErrors] = useState({});
  const {setIsLoggedIn} = useContext(Context)

  const validateForm = () => {
    const newErrors = {};
    
    // Email validation
    if (!email.current?.value || email.current.value.trim() === "") {
      newErrors.email = "Please enter your email";
    } else if (!email.current.value.includes('@')) {
      newErrors.email = "Please enter a valid email";
    }
    
    // Password validation
    if (!password.current?.value || password.current.value.trim() === "") {
      newErrors.password = "Please enter your password";
    } else if (password.current.value.length < 10) {
      newErrors.password = "Password must be at least 10 characters";
    }
    
    // Checkbox validation
    if (!isChecked.current?.checked) {
      newErrors.checkbox = "You must accept the terms";
    }
    
    setErrors(newErrors);
    if( Object.keys(newErrors).length !== 0){
           return false;
    }
    return true
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = validateForm();
    if (isValid) {
        console.log("Form submitted successfully");
        setIsLoggedIn(true);
    } else {
        setIsLoggedIn(false); 
    }
};

  return (
    <form className='sign' onSubmit={handleSubmit}>
      <h2>Login</h2>
      <div className='inputs'>
        <label>Email:</label>
        <input type="text" ref={email} placeholder='Email' /><br />
        {errors.email && <p className="error">{errors.email}</p>}<br />
        
        <label>Password:</label>
        <input type="password" ref={password} placeholder='Password' /><br />
        {errors.password && <p className="error">{errors.password}</p>} <br />
        
        <div>
          <input className='check' type="checkbox" ref={isChecked} id="check" />
          <label htmlFor="check">Accept the terms</label>
        </div>
        {errors.checkbox && <p className="error">{errors.checkbox}</p>}
        
        <button type='submit'>Submit</button>
      </div>
    </form>
  );
}
