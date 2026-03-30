import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Register from './../Register/Register';
import { authContext } from '../../Context/AuthContext';
import { toast } from 'react-hot-toast';

const Navbar = () => {
    const { token, logoutContext, userData } = useContext(authContext)
    const navigate = useNavigate()
    function logout() {
        logoutContext()
        toast.success("Logout succesfully!")
        navigate("/login")
    }
    return (
        <div className="navbar bg-base-100 shadow-lg px-15  shadow-blue-200/25">
            <div className="flex-1 ">
                {token ? <Link to={"/"} className="btn btn-ghost text-blue-700 text-xl">LinkedPosts</Link> : <Link to={"/login"} className="btn btn-ghost text-blue-700 text-xl">Login First</Link>}
            </div>
            <div className="flex gap-2">

                {token ? <div className="dropdown dropdown-end">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                        <div className="w-10 rounded-full">
                            <img
                                alt="Tailwind CSS Navbar component"
                                src={`${userData?.photo}`} />
                        </div>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">


                        <p className='inline m-2'>signed as <span className='block font-bold'>{userData?.email}</span></p>


                        <li><Link to={"/profile"} > <i className='fa-solid fa-user'></i>Profile</Link></li>
                        <li><Link to={"/settings"} > <i className='fa-solid fa-gear'></i> Settings</Link></li>
                        <li><button className='hover:text-red-600' onClick={logout}> <i className="fa-solid fa-arrow-right-from-bracket"></i>Logout</button></li>
                    </ul>
                </div> :
                    <div className="flex-none">
                        <ul className="menu menu-horizontal px-1">

                            <li><Link to={"/login"}>Login</Link></li>
                            <li><Link to={"/register"}>Register</Link></li>

                        </ul>
                    </div>}
               


            </div>
        </div>
    )
}

export default Navbar
