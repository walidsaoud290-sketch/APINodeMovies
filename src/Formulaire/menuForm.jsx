import './style.css'
import { Link,Outlet } from 'react-router-dom'

import {FaHome} from 'react-icons/fa'
function MenuForm() {
 return (
    <>
    
      <div className='menuForm'>
        <ul className='list-form'>
            <li><Link className='link' to="/">Login</Link></li>
            <li><Link className='link' to="/signin">SignIn</Link></li>
        </ul>
          <div className="out">
            <Outlet />
          </div>
      </div>
      
    </>
  )
}

export default MenuForm