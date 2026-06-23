import { useState } from "react";

import largeLogo from "../assets/largeLogo.svg";
import smallLogo from "../assets/smallLogo.svg";

import hamburgerIcon from "../assets/3linesHamburger.svg";
import closeIcon from "../assets/closeNav.svg";

import trackerIcon from "../assets/tracker.svg";
import searchIcon from "../assets/search.svg";
import archivedIcon from "../assets/archived.svg";
import supportIcon from "../assets/support.svg";

const Navbar = ({ activePage, setActivePage }) => {
    const [isOpen, setIsOpen] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);

    // Later replace from database
    const user = {
        firstName: "Chakradhar",
        lastName: "M",
    };

    const initials = `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`;

    const navItems = [
        {
            name: "Trackers",
            icon: trackerIcon,
        },
        {
            name: "Job Search",
            icon: searchIcon,
        },
        {
            name: "Archived",
            icon: archivedIcon,
        },
    ];

    const handleNavClick = (pageName) => {
        setActivePage(pageName);
        setMobileOpen(false); // Close drawer on mobile click
    };

    return (
        <>
            {/* MOBILE TOP BAR */}
            <div className="md:hidden flex h-14 bg-white border-b border-gray-100 items-center px-4 fixed top-0 left-0 right-0 z-40 justify-between">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setMobileOpen(true)}
                        className="cursor-pointer flex items-center justify-center p-1.5 hover:bg-gray-100 rounded-lg"
                    >
                        <img
                            src={hamburgerIcon}
                            alt="Open Menu"
                            className="w-6 h-6 opacity-70"
                        />
                    </button>
                    <span className="font-bold text-teal-850 text-sm tracking-wider uppercase">Career Copilot</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-teal-800 text-white flex items-center justify-center text-xs font-semibold">
                    {initials}
                </div>
            </div>

            {/* MOBILE OVERLAY */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 md:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* SIDEBAR */}
            <aside
                className={` bg-white border-r border-gray-100 flex flex-col justify-between transition-all duration-300 md:sticky md:top-0 fixed top-0 left-0 h-screen z-50
                    ${mobileOpen
                        ? "translate-x-0 w-64"
                        : "-translate-x-full md:translate-x-0"
                    }
                    ${isOpen ? "md:w-[220px]" : "md:w-[72px]"}`}
            >
                {/* TOP */}
                <div>
                    {/* HEADER */}
                    <div className="h-16 flex items-center justify-between px-4">
                        {isOpen ? (
                            <>
                                <img src={largeLogo} alt="Job Tracker" className="h-9" />

                                <button onClick={() => setIsOpen(false)} className="hidden md:block cursor-pointer" >
                                    <img src={closeIcon} alt="" className="w-5 h-5 opacity-70" />
                                </button>
                            </>
                        ) : (
                            <button onClick={() => setIsOpen(true)} className="hidden md:block mx-auto cursor-pointer" >
                                <img src={smallLogo} alt="" className="h-9" />
                            </button>
                        )}

                        {/* MOBILE CLOSE */}
                        <button className="md:hidden cursor-pointer" onClick={() => setMobileOpen(false)} >
                            <img src={closeIcon} alt="" className="w-5 h-5 opacity-70" />
                        </button>
                    </div>

                    {/* COLLAPSED DESKTOP MENU ICON */}
                    {!isOpen && (
                        <div className="hidden md:flex justify-center py-4 cursor-pointer" onClick={() => setIsOpen(true)}>
                            <img src={hamburgerIcon} alt="" className="w-5 h-5 opacity-70" />
                        </div>
                    )}

                    {/* NAVIGATION */}
                    <nav className="p-3 space-y-2">
                        {navItems.map((item) => {
                            const isActive = activePage === item.name;
                            return (
                                <button 
                                    key={item.name} 
                                    onClick={() => handleNavClick(item.name)}
                                    className={` w-full flex items-center gap-3 px-3 py-3 rounded-lg transition cursor-pointer
                                        ${isActive ? "bg-teal-50 text-teal-800 font-semibold" : "hover:bg-gray-50 text-gray-700"}`}
                                >
                                    <img src={item.icon} alt="" className={`w-5 h-5 shrink-0 ${isActive ? "opacity-100 filter-teal" : "opacity-70"}`} />
                                    {(isOpen || mobileOpen) && (
                                        <span className="font-medium">
                                            {item.name}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* BOTTOM */}
                <div className="p-3">
                    <div className="space-y-2">
                        <button 
                            onClick={() => handleNavClick("Support")}
                            className={` w-full flex items-center gap-3 px-3 py-3 rounded-lg transition cursor-pointer
                                ${activePage === "Support" ? "bg-teal-50 text-teal-800 font-semibold" : "hover:bg-gray-50 text-gray-700"}`}
                        >
                            <img src={supportIcon} alt="" className={`w-5 h-5 ${activePage === "Support" ? "opacity-100" : "opacity-70"}`} />

                            {(isOpen || mobileOpen) && (
                                <span className="font-medium">
                                    Support
                                </span>
                            )}
                        </button>

                        <button 
                            onClick={() => handleNavClick("Account")}
                            className={` w-full flex items-center gap-3 px-3 py-3 rounded-lg transition cursor-pointer
                                ${activePage === "Account" ? "bg-teal-50 text-teal-800 font-semibold" : "hover:bg-gray-50 text-gray-700"}`}
                        >
                            <div className={` w-9 h-9 rounded-full border flex items-center justify-center text-sm font-semibold shrink-0
                                ${activePage === "Account" ? "bg-teal-800 text-white" : "opacity-70"}`}
                            >
                                {initials}
                            </div>

                            {(isOpen || mobileOpen) && (
                                <span className="font-medium">
                                    Account
                                </span>
                            )}
                        </button>
                    </div>

                    {/* MOBILE LOGO BOTTOM */}
                    <div className="md:hidden mt-8 flex justify-center">
                        <img
                            src={largeLogo}
                            alt=""
                            className="h-8"
                        />
                    </div>
                </div>
            </aside >
        </>
    );
};

export default Navbar;