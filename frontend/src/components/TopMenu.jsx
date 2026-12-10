
import React from "react";
import { FaListUl, FaUserCheck, FaUserCog } from "react-icons/fa";
import { GiTwoCoins } from "react-icons/gi";
import { MdEmail } from "react-icons/md";
import { TbLogout2 } from "react-icons/tb";
import { useCurrent } from "../hooks/auth/useCurrent";
import { useSignout } from "../hooks/auth/userSignout";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function TopMenu({ onShowSidebar }) {
    const { data: user } = useCurrent();
    const { isloading, signout } = useSignout();
    const navigate = useNavigate();

    const handleSignout = async () => {
        const res = await signout();

        if (res?.success) {
            toast.success("Sign out successfully!");
            navigate("/signin");
        }
    };

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-[#E9E5DC] bg-white/95 px-4 backdrop-blur sm:px-6">

            {/* Left Section */}
            <div className="flex items-center gap-2 sm:gap-4">

                <button
                    onClick={onShowSidebar}
                    type="button"
                    aria-label="Toggle sidebar"
                    className="flex h-11 w-11 items-center justify-center rounded-lg text-[#303D27] transition-colors hover:bg-[#E8EBDD]"
                >
                    <FaListUl size={18} />
                </button>

                <div className="hidden sm:block">
                    <p className="text-sm font-semibold text-[#303D27]">
                        BookHub POS
                    </p>
                    <p className="text-xs text-[#89877F]">
                        Store Management
                    </p>
                </div>

            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2 sm:gap-3">

                {/* POS Button */}
                <Link
                    to="/sale/pos"
                    className="flex h-11 items-center gap-2 rounded-lg bg-[#303D27] px-3 text-sm font-medium text-white transition-colors hover:bg-[#405735] sm:px-4"
                >
                    <GiTwoCoins size={18} />
                    <span>POS</span>
                </Link>

                {/* User Dropdown */}
                <div className="dropdown dropdown-end">

                    <button
                        type="button"
                        tabIndex={0}
                        className="flex h-11 items-center gap-2 rounded-lg border border-[#E9E5DC] px-2 transition-colors hover:bg-[#F7F4EE] sm:px-3"
                    >
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DDA6A5] text-[#303D27]">
                            <FaUserCog size={16} />
                        </div>

                        <span className="hidden sm:block text-sm font-medium text-[#303B25] capitalize max-w-28 truncate">
                            {user?.username || "Account"}
                        </span>
                    </button>

                    <ul
                        tabIndex={0}
                        className="dropdown-content menu z-50 mt-3 w-64 rounded-xl border border-[#E9E5DC] bg-white p-2 shadow-lg"
                    >

                        {/* User Role */}
                        <li className="border-b border-[#E9E5DC]">
                            <div className="flex items-center gap-3 py-3 cursor-default hover:bg-transparent">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E8EBDD] text-[#303D27]">
                                    <FaUserCheck size={17} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs text-[#89877F]">
                                        Role
                                    </p>
                                    <p className="text-sm font-medium capitalize text-[#303D27]">
                                        {user?.role || "User"}
                                    </p>
                                </div>
                            </div>
                        </li>

                        {/* User Email */}
                        <li className="border-b border-[#E9E5DC]">
                            <div className="flex items-center gap-3 py-3 cursor-default hover:bg-transparent">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6E8E7] text-[#303D27]">
                                    <MdEmail size={17} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs text-[#89877F]">
                                        Email Address
                                    </p>
                                    <p className="truncate text-sm text-[#303D27]">
                                        {user?.email || "No email"}
                                    </p>
                                </div>
                            </div>
                        </li>

                        {/* Sign Out */}
                        <li className="mt-1">
                            <button
                                onClick={handleSignout}
                                type="button"
                                disabled={isloading}
                                className="flex items-center gap-3 p-3 rounded-lg text-red-600 hover:bg-red-50 disabled:opacity-50"
                            >
                                {isloading ? (
                                    <span className="loading loading-spinner loading-sm" />
                                ) : (
                                    <TbLogout2 size={19} />
                                )}

                                <span>
                                    {isloading ? "Signing out..." : "Sign out"}
                                </span>
                            </button>
                        </li>

                    </ul>
                </div>

            </div>
        </header>
    );
}

export default TopMenu;
