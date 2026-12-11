
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSignin } from "../../hooks/auth/useSignin";
import toast from "react-hot-toast";
import { normalizeRole } from "../../util/normalizeRole";

function Signin() {
    const navigate = useNavigate();
    const { isLoading, signin } = useSignin();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await signin(email, password);

        if (res?.success) {
            const role = normalizeRole(res?.result?.role);

            if (role === "admin" || role === "super") {
                navigate("/");
            } else if (role === "cashier") {
                navigate("/cashier/pos");
            } else {
                navigate("/aunthorization");
            }

            toast.success("Sign in successfully!");
        }
    };

    return (
        <div className="min-h-screen bg-[#F8F5EF] flex items-center justify-center p-4">

            <div className="w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-2">

              
                <div className="bg-[#303B25] text-[#F8F5EF] p-6 sm:p-8 md:p-12 flex flex-col justify-center">

                    <div className="flex items-center gap-3 mb-8 sm:mb-12">
                        <img
                            src="/logo.png"
                            alt="BookHub"
                            className="w-10 h-10 object-contain"
                        />
                        <h1 className="text-2xl font-serif font-bold">
                            BookHub
                        </h1>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-serif leading-tight mb-4">
                        Welcome to
                        <span className="block text-[#E9BFC0] italic">
                            BookHub.
                        </span>
                    </h2>

                    <p className="text-sm leading-7 text-[#D9D6C9] max-w-xs">
                        Manage your bookstore and stationery business
                        with ease.
                    </p>

                </div>

                
                <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center">

                    <div className="mb-8">
                        <h2 className="text-3xl font-serif font-bold text-[#303B25]">
                            Sign In
                        </h2>

                        <p className="text-sm text-gray-500 mt-2">
                            Please enter your account details.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                       
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-[#303B25] mb-2"
                            >
                                Email Address
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                autoComplete="email"
                                required
                                className="w-full h-12 px-4 rounded-lg border border-[#E5E2D9] bg-[#FAF9F6] text-sm outline-none focus:border-[#303B25] focus:ring-2 focus:ring-[#303B25]/10 transition"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-[#303B25] mb-2"
                            >
                                Password
                            </label>

                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                minLength={6}
                                required
                                className="w-full h-12 px-4 rounded-lg border border-[#E5E2D9] bg-[#FAF9F6] text-sm outline-none focus:border-[#303B25] focus:ring-2 focus:ring-[#303B25]/10 transition"
                            />
                        </div>

                        
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-12 rounded-lg bg-[#303B25] text-white text-sm font-semibold hover:bg-[#414D34] transition disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <span className="loading loading-spinner loading-sm" />
                            ) : (
                                "Sign In"
                            )}
                        </button>

                    </form>

                    <p className="text-center text-xs text-gray-400 mt-8">
                        © 2026 BookHub. All rights reserved.
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Signin;
