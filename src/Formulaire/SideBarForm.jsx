import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MenuForm from './menuForm';
import FormLogin from './formLogin';
import FormSign from './FormSign';
import './style.css';
import { createContext, useState } from 'react';
import SideBarMovie from '../Layout/SideBarMovie';
export const Context = createContext();

export default function SideBar() {
    const [isLoggedIn,setIsLoggedIn] = useState(false);
    return (
        <Context.Provider value={{isLoggedIn,setIsLoggedIn}}>
            {isLoggedIn ? (
                <SideBarMovie />
            ) : (
                <BrowserRouter>
                    <Routes>
                        <Route path='/' element={<MenuForm />}>
                            <Route index element={<FormLogin />} />
                            <Route path='signin' element={<FormSign />} />
                        </Route>
                    </Routes>
                </BrowserRouter>
            )}
        </Context.Provider>
    );
}