
import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import { AiFillHome } from "react-icons/ai";
import { FaCashRegister, FaUserFriends } from "react-icons/fa";
import { FaHandshakeSimple, FaUser } from "react-icons/fa6";
import { GoChevronDown } from "react-icons/go";
import { IoBagHandle } from "react-icons/io5";
import { MdCategory } from "react-icons/md";
import { PiPackageFill } from "react-icons/pi";
import { TbActivityHeartbeat } from "react-icons/tb";

function Sidebar({ isShowSidebar, isMobileOpen, onClose }) {
    const [isToggleSale, setIsToggleSale] = useState(false);
    const [isToggleReport, setIsToggleReport] = useState(false);

    const navClass = ({ isActive }) =>
        `sidebar-link flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
        ${
            isActive
                ? "bg-[#F7F4EE] text-[#303D27] shadow-sm"
                : "text-[#E8EBDD] hover:bg-[#405735] hover:text-white"
        }`;

    const subNavClass = ({ isActive }) =>
        `sidebar-link flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors duration-200
        ${
            isActive
                ? "bg-[#F7F4EE] text-[#303D27] font-semibold"
                : "text-[#E8EBDD] hover:bg-[#405735] hover:text-white"
        }`;

    return (
        <aside
            aria-label="Main navigation"
            className={`
                bookhub-sidebar
                fixed top-0 left-0 z-40
                h-screen w-64
                bg-[#303D27]
                border-r border-white/10
                flex flex-col
                overflow-y-auto overflow-x-hidden
                transition-all duration-300
                ${
                    isMobileOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                }
                ${isShowSidebar ? "lg:translate-x-0" : "lg:w-0 lg:-translate-x-full"}
            `}
        >
            {/* Logo */}
            <div className="h-20 px-6 flex items-center gap-3 shrink-0 border-b border-white/10">
                <img
                    src="/logo.png"
                    alt="BookHub"
                    className="w-9 h-9 object-contain"
                />

                <div>
                    <h1 className="text-xl font-serif font-bold text-[#F7F4EE]">
                        BookHub
                    </h1>
                    <p className="text-[9px] tracking-[0.25em] text-[#AAB49F]">
                        BOOKS & STATIONERY
                    </p>
                </div>
                <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={onClose}
                    className="ml-auto flex h-10 w-10 items-center justify-center rounded-lg text-[#E8EBDD] hover:bg-[#405735] lg:hidden"
                >
                    <span aria-hidden="true" className="text-2xl leading-none">×</span>
                </button>
            </div>

            {/* Navigation */}
            <nav
                className="flex-1 px-4 py-6"
                onClick={(event) => {
                    if (event.target.closest("a")) onClose();
                }}
            >

                <p className="px-4 mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#AAB49F] uppercase">
                    Main Menu
                </p>

                <ul className="space-y-1">

                    <li>
                        <NavLink to="/" end className={navClass}>
                            <AiFillHome size={19} />
                            <span>Dashboard</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/customer" className={navClass}>
                            <FaUserFriends size={18} />
                            <span>Customer</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/supplier" className={navClass}>
                            <FaHandshakeSimple size={18} />
                            <span>Supplier</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/category" className={navClass}>
                            <MdCategory size={19} />
                            <span>Category</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/product" className={navClass}>
                            <PiPackageFill size={19} />
                            <span>Products</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/purchase" className={navClass}>
                            <IoBagHandle size={19} />
                            <span>Purchase</span>
                        </NavLink>
                    </li>

                </ul>

                {/* Sales */}
                <div className="mt-7">

                    <p className="px-4 mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#AAB49F] uppercase">
                        Transactions
                    </p>

                    <button
                        onClick={() => setIsToggleSale(!isToggleSale)}
                        className="sidebar-link w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium text-[#E8EBDD] hover:bg-[#405735] hover:text-white transition-colors"
                    >
                        <span className="flex items-center gap-3">
                            <FaCashRegister size={18} />
                            Sales
                        </span>

                        <GoChevronDown
                            className={`transition-transform duration-200 ${
                                isToggleSale ? "rotate-180" : ""
                            }`}
                        />
                    </button>

                    {isToggleSale && (
                        <ul className="mt-1 ml-5 pl-3 border-l border-white/10 space-y-1">

                            <li>
                                <NavLink
                                    to="/sale/list"
                                    className={subNavClass}
                                >
                                    <TbActivityHeartbeat size={17} />
                                    Sale List
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/sale/pos"
                                    className={subNavClass}
                                >
                                    <FaCashRegister size={17} />
                                    POS
                                </NavLink>
                            </li>

                        </ul>
                    )}
                </div>

                {/* Reports */}
                <div className="mt-4">

                    <button
                        onClick={() => setIsToggleReport(!isToggleReport)}
                        className="sidebar-link w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium text-[#E8EBDD] hover:bg-[#405735] hover:text-white transition-colors"
                    >
                        <span className="flex items-center gap-3">
                            <TbActivityHeartbeat size={19} />
                            Reports
                        </span>

                        <GoChevronDown
                            className={`transition-transform duration-200 ${
                                isToggleReport ? "rotate-180" : ""
                            }`}
                        />
                    </button>

                    {isToggleReport && (
                        <ul className="mt-1 ml-5 pl-3 border-l border-white/10 space-y-1">

                            <li>
                                <NavLink
                                    to="/report/sale"
                                    className={subNavClass}
                                >
                                    <TbActivityHeartbeat size={17} />
                                    Sale Report
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/report/stock"
                                    className={subNavClass}
                                >
                                    <PiPackageFill size={17} />
                                    Stock Report
                                </NavLink>
                            </li>

                        </ul>
                    )}
                </div>

                {/* Users */}
                <div className="mt-7">

                    <p className="px-4 mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#AAB49F] uppercase">
                        Management
                    </p>

                    <NavLink to="/user" className={navClass}>
                        <FaUser size={18} />
                        <span>Users</span>
                    </NavLink>

                </div>

            </nav>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-white/10 shrink-0">
                <p className="text-xs text-[#AAB49F]">
                    © 2026 BookHub POS
                </p>
            </div>

        </aside>
    );
}

export default Sidebar;
