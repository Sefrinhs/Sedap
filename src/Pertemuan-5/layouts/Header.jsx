import { FaBell, FaSearch } from "react-icons/fa";
import { FcAreaChart } from "react-icons/fc";
import { SlSettings } from "react-icons/sl";

export default function Header() {
    return (
        <div id="header-container" className="flex justify-between items-center p-4">
            {/* Search Bar */}
            <div id="search-bar" className="relative w-full max-w-lg">
                <input
                    id="search-input" className="border border-gray-100 p-2 pr-10 bg-white w-full max-w-lg rounded-md outline-none"
                    type="text"
                    placeholder="Search Here..."
                />
                <FaSearch id="search-icon" className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-300" />
            </div>

            {/* Icon & Profile Section */}
            <div id="icons-container" className="flex items-center space-x-4">
                {/* Icons */}
                <div id="notification-icon" className="relative p-3 bg-blue-100 rounded-2xl text-blue-500 cursor-pointer">
                    <FaBell />
                    <span id="notification-badge" className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-blue-200 rounded-full px-2 py-1 text-xs">50</span>
                </div>
                <div id="chart-icon" className="p-3 bg-blue-100 rounded-2xl cursor-pointer">
                    <FcAreaChart />
                </div>
                <div id="settings-icon" className="p-3 bg-red-100 rounded-2xl text-red-500 cursor-pointer">
                    <SlSettings />
                </div>
             

                {/* Profile Section */}
                <div id="profile-container" className="flex items-center space-x-4 border-l pl-4 border-gray-300">
                    <span id="profile-text">
                        Hello, <b>PUJA ERISTA</b>
                    </span>
                    <img
                        id="profile-avatar"
                        src="data:image/png;base64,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"
                        className="w-10 h-10 rounded-full"
                    />
                </div>
            </div>
        </div>
    );
}
