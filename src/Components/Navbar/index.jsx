
import { useContext } from "react"
import { NavLink, Link, useLocation } from "react-router-dom"
import { GlobalContext } from "../../context"

import './index.css'


export default function Navbar(){
    const {pathname} = useLocation()
    const {searchParams, setSearchParams, handleSubmit, favorites} = useContext(GlobalContext)
    console.log(searchParams)
    return <nav  className="flex justify-between items-center py-8 container mx-auto flex-col lg:flex-row gap-5 lg:gap:0">
        <h2 className="text-2xl font-semibold" >
            <Link to={'/'} >
            FoodRecipe
            </Link>

            
        </h2>
        <>
       { (pathname==='/') ? <form onSubmit={handleSubmit}>

            <input type="text"
            value={searchParams}
            onChange={(e)=>setSearchParams(e.target.value)}
            name="search"
            placeholder="Enter items"
            className="bg-white/75 p-3 px-8 rounded-full outline-none lg:w-96 shadow-lg shadow-red-100 focus:shadow-red-200"/>
        </form> : null}
        </>
        <ul className="flex gap-5">
            <li>

            <NavLink to={'/'} className={({isActive})=>`text-black hover:text-gray-700 duration-300 ${isActive ? 'underline' : null} `}>Home</NavLink>
            </li>
            <li>

            <NavLink to={'/favourites'} className={({isActive})=>`text-black hover:text-gray-700 duration-300 ${isActive ? 'underline' : null} `}>Favourites {favorites.length ? <span className="inline-flex items-center justify-center w-5 h-5 bg-black text-white rounded-full text-xs">{favorites.length}</span> : null}</NavLink>
            </li>
        </ul>
    </nav>
}