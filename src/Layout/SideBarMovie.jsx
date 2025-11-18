import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from '../TypeMovies/Home'
import Menu from './Menu'
import './App.css'
import Comedy from '../TypeMovies/comedy'
import Drama from '../TypeMovies/drama'
import Family from '../TypeMovies/family'
import Horror from '../TypeMovies/horror'
import ScifiFantasy from '../TypeMovies/ScifiFantasy'
import Mystery from '../TypeMovies/Mystery'
import Western from '../TypeMovies/Western' 
import Animation from '../TypeMovies/animation'
export default function SideBarMovie() {
  return (
    <>
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<Menu />}>
                <Route index element={<Home />}/>
                <Route path='comedy' element={<Comedy />} />
                <Route path='animation' element={<Animation />} />
                <Route path='drama' element={<Drama />} />
                <Route path='family' element={<Family />}/>
                <Route path='horror' element={<Horror />} />
                <Route path='scifi-fantasy' element={<ScifiFantasy />} />
                <Route path='mystery' element={<Mystery />} />
                <Route path='western' element={<Western />} />
            </Route> 
        </Routes>
    </BrowserRouter>
    </>
  )
}
