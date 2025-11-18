import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './Layout/App.jsx'
import SideBar from './Formulaire/SideBarForm.jsx'
import Menu from './Layout/Menu.jsx'
import FormLogin from './Formulaire/formLogin.jsx'
import FormSign from './Formulaire/FormSign.jsx'
import SideBarMovie from './Layout/SideBarMovie.jsx'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SideBar />
  </StrictMode>,
)
