import './App.css'
import {Link, Outlet} from 'react-router-dom'
import { FaHome } from 'react-icons/fa'
export default function Menu() {
  return (
    <>
    <div className='menu'>
        <ul>
            {["Home","comedy","animation","drama","family","western","scifi-fantasy","horror","action-adventure"].map((movie,key)=>{
                return <li value={movie} key={key}><Link className='linkMovie' to={`${movie==="Home" ? "/" :movie}`}>{movie==="Home" ? <FaHome />:movie}</Link></li>
            })}
        </ul>        
    </div>
    <div>
        <Outlet />
    </div>
    </>
    
  )
}
