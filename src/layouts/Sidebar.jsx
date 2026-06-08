import { BiFoodMenu } from "react-icons/bi"; 
import { MdDashboard } from "react-icons/md"; 
import { NavLink } from "react-router-dom";
import { AiOutlineUser } from "react-icons/ai"; 
import { AiOutlineUnorderedList } from "react-icons/ai";  
export default function Sidebar() {
    const menuClass = ({ isActive }) =>
        `flex cursor-pointer items-center rounded-xl p-4 space-x-2
        ${
        isActive
            ? "text-hijau bg-green-200 font-extrabold"
            : "text-gray-600 hover:text-hijau hover:bg-green-200 hover:font-extrabold"
        }`;
    return (
        <div id="sidebar" className="flex min-h-screen w-90 flex-col bg-white p-10 shadow-lg">
            {/* Logo */}
            <div id="sidebar-logo" className="flex flex-col">
                <span id="logo-title" className="font-poppins-extrabold text-[48px] text-gray-900">
		                Sedap <b id="logo-dot" className="text-hijau">.</b>
		            </span>
                <span id="logo-subtitle" className="font-semibold text-gray-400">Modern Admin Dashboard</span>
            </div>

            {/* List Menu */}
            <div id="sidebar-menu" className="mt-10">
                <ul id="menu-list" className="space-y-3">
                    <li>
	                    <NavLink 
                            id="menu-1"
                            to="/" 
                            className={menuClass}
                        >
                            <MdDashboard  className="mr-4 text-xl"/>
                            Dashboard</NavLink>
	                  </li>
                    <li>
	                    <NavLink 
                            id="menu-2"
                            to="/orders"
                            className={menuClass}
                        >
                            <AiOutlineUnorderedList className="mr-4 text-xl"/>
                            Orders</NavLink>
	                  </li>
	                  <li>
	                    <NavLink 
                            id="menu-3"
                            to="/customers"
                            className={menuClass}
                        >
                            <AiOutlineUser className="mr-4 text-xl"/>
                            Customers</NavLink>
	                  </li>

                      <li>
	                    <NavLink
                            id="menu-4"
                            to="/products"
                            className={menuClass}
                        >
                            <BiFoodMenu className="mr-4 text-xl" />
                            Products
                        </NavLink>
	                  </li>

                      {/* <li>
                        <NavLink to="/error-400" className={menuClass}>
                            <span className="mr-4">⚠️</span>
                            Error 400
                        </NavLink>
                      </li>

                      <li>
                        <NavLink to="/error-401" className={menuClass}>
                            <span className="mr-4">🔒</span>
                            Error 401
                        </NavLink>
                      </li>

                      <li>
                        <NavLink to="/error-403" className={menuClass}>
                            <span className="mr-4">⛔</span>
                            Error 403
                        </NavLink>
                      </li> */}
                </ul>
            </div>

            {/* Footer */}
            <div id="sidebar-footer" className="mt-auto">
                <div id="footer-card" className="bg-hijau px-4 py-2 rounded-md shadow-lg mb-10 flex items-center">
                    <div id="footer-text" className="text-white text-sm">
                        <span>Please organize your menu through button below!</span>
                        <div id="add-menu-button" className="flex justify-center items-center p-2 mt-3 bg-white rounded-md space-x-2">
                            <span className="text-gray-600 flex items-center">Add Menu</span>
                        </div>
                    </div>
                    <img id="footer-avatar" className="w-20 rounded-full" src="https://cdn-icons-png.freepik.com/256/2632/2632833.png?semt=ais_white_label" />
                </div>
                <span id="footer-brand" className="font-bold text-gray-400">Sedap Restaurant Admin Dashboard</span>
                <p id="footer-copyright" className="font-light text-gray-400">&copy; 2025 All Right Reserved</p>
            </div>
        </div>
    );
}
