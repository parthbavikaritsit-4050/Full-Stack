import { Link, Navigate } from "react-router-dom";

function Navbar() {

    return (

        <nav className="flex justify-between items-center p-4 text-white bg-gray-900">
            <h1 className="text-xl font-bold">My app</h1>

            <div className="hidden md:flex gap-6 ">
                
                <Link to="/">Home</Link>
                <Link to="/profile">Profile</Link>
                <Link to="/products">Products</Link>
                <Link to="/aboutus">About</Link>
                <Link to="/contactus">Contact</Link>
                <Link to="/blogs">Blogs</Link>
                <Link to="/dynamic">Dynamic Style</Link>
                

            </div>
            <button className="md:hidden text-2xl">
                ☰
            </button>

        </nav>
    );
}

export default Navbar;