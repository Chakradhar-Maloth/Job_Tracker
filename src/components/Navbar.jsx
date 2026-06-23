import { useState } from "react";

import largeLogo from "../assets/largeLogo.svg";
import smallLogo from "../assets/smallLogo.svg";

import hamburgerIcon from "../assets/3linesHamburger.svg";
import closeIcon from "../assets/closeNav.svg";

import trackerIcon from "../assets/tracker.svg";
import searchIcon from "../assets/search.svg";
import archivedIcon from "../assets/archived.svg";
import supportIcon from "../assets/support.svg";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);

    // Later replace from database
    const user = {
        firstName: "Chakradhar",
        lastName: "M",
    };

    const initials = `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""
        }`;

    const navItems = [
        {
            name: "Trackers",
            icon: trackerIcon,
            active: true,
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

    return (
        <>
            {/* MOBILE HAMBURGER */}
            <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden fixed top-4 left-4 z-50"
            >
                <img
                    src={hamburgerIcon}
                    alt=""
                    className="w-6 h-6 opacity-70"
                />
            </button>

            {/* MOBILE OVERLAY */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 md:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* SIDEBAR */}
            <aside
                className={` bg-white border-r flex flex-col justify-between transition-all duration-300 md:relative md:translate-x-0 fixed top-0 left-0 h-screen z-50 *
                    ${mobileOpen
                        ? "translate-x-0 w-64"
                        : "-translate-x-full md:translate-x-0"
                    }
                    ${isOpen ? "md:w-[220px]" : "md:w-[72px]"}`}
            >
                {/* TOP */}
                <div>
                    {/* HEADER */}
                    <div className="h-16 flex items-center justify-between px-4 border-b">
                        {isOpen ? (
                            <>
                                <img src={largeLogo} alt="Job Tracker" className="h-9 opacity-70" />

                                <button onClick={() => setIsOpen(false)} className="hidden md:block" >
                                    <img src={closeIcon} alt="" className="w-5 h-5 opacity-70" />
                                </button>
                            </>
                        ) : (
                            <button onClick={() => setIsOpen(true)} className="hidden md:block mx-auto" >
                                <img src={smallLogo} alt="" className="h-9 opacity-70" />
                            </button>
                        )}

                        {/* MOBILE CLOSE */}
                        <button className="md:hidden" onClick={() => setMobileOpen(false)} >
                            <img src={closeIcon} alt="" className="w-5 h-5 opacity-70" />
                        </button>
                </div>

                {/* COLLAPSED DESKTOP MENU ICON */}
                {!isOpen && (
                    <div className="hidden md:flex justify-center py-4">
                        <img src={hamburgerIcon} alt="" className="w-5 h-5 opacity-70" />
                    </div>
                )}

                {/* NAVIGATION */}
                <nav className="p-3 space-y-2">
                    {navItems.map((item) => (
                        <button key={item.name} className={` w-full flex items-center gap-3 px-3 py-3 rounded-lg transition
                                ${item.active ? "bg-gray-100" : "hover:bg-gray-50"}`}>

                            <img src={item.icon} alt="" className="w-5 h-5 opacity-70 shrink-0" />
                            {(isOpen || mobileOpen) && (
                                <span className="opacity-70 font-medium">
                                    {item.name}
                                </span>
                            )}
                        </button>
                    ))}
                </nav>
            </div>

            {/* BOTTOM */}
            <div className="border-t p-3">
                <div className="space-y-2">
                    <button className=" w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50">
                        <img src={supportIcon} alt="" className="w-5 h-5 opacity-70" />

                        {(isOpen || mobileOpen) && (
                            <span className="opacity-70">
                                Support
                            </span>
                        )}
                    </button>

                    <button className=" w-full flex items-center gap-3 px-3 py-3 rounded-lg  hover:bg-gray-50">
                        <div className=" w-9 h-9 rounded-full border flex items-center justify-center text-sm font-medium opacity-70 " >
                            {initials}
                        </div>

                        {(isOpen || mobileOpen) && (
                            <span className="opacity-70">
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
                        className="h-8 opacity-70"
                    />
                </div>
            </div>
        </aside >
        </>
    );
};

export default Navbar;