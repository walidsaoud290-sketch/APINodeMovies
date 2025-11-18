import { useContext, useRef,useState } from "react"

import './style.css'
import { Context } from "./SideBarForm";
import { useNavigate } from "react-router-dom";
export default function FormSign() {
    const email = useRef(null);
    const {setIsLoggedIn} = useContext(Context)
    const password = useRef(null);
      const navigate = useNavigate()
    const FullName = useRef(null);
    const phoneNumber = useRef(null);
    const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    

    if (!email.current?.value || email.current.value.trim() === "") {
      newErrors.email = "Please enter your email";
    } else if (!email.current.value.endsWith('.com')) {
      newErrors.email = "Email must end with .com";
    }
    

    if (!password.current?.value || password.current.value.trim() === "") {
      newErrors.password = "Please enter your password";
    } else if (password.current.value.length < 10) {
      newErrors.password = "Password must be at least 10 characters";
    }
    if(phoneNumber.current.value.trim()==="" || !phoneNumber.current.value){
      newErrors.phoneNumber="please enter your phone number"
    }else if(phoneNumber.current.value.length < 10){
      newErrors.phoneNumber="number phone invalide"
    }
    
    if (!FullName.current?.value || FullName.current.value.trim() === "") {
      newErrors.fullName = "Please enter your full name";
    } else if (FullName.current.value.length < 6) {
      newErrors.fullName = "Full name must be at least 6 characters";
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
        navigate('/')
        setIsLoggedIn(true); 
    } else {
        setIsLoggedIn(false); 
    }
};

  return (
    <form onSubmit={handleSubmit}>
      <h2>Sign in</h2>
      <div className='container-Sign-in'>
        <label>Email:</label>
        <input type="text" ref={email} placeholder='Email' /><br />
        {errors.email && <p className="error">{errors.email}</p>} <br />
        
        <label>Full Name:</label>
        <input placeholder="your name" type="text" ref={FullName} /><br />
        {errors.fullName && <p className="error">{errors.fullName}</p>} <br />
        
        <label>Phone Number:</label>
        <input placeholder="number phone " type="text" ref={phoneNumber} /><br />
        {errors.phoneNumber && <p className="error">{errors.phoneNumber}</p>} <br />

        <label>Password:</label>
        <input type="password" ref={password} placeholder='Password' /><br />
        {errors.password && <p className="error">{errors.password}</p>}<br/>
        
        <button type='submit'>Sign in</button>
      </div>
    </form>
  );
}
