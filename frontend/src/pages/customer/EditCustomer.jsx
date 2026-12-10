
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCollection } from "../../hooks/useCollection";
import toast from "react-hot-toast";
import { useFindById } from "../../hooks/useFindById";
import { FaUserEdit } from "react-icons/fa";

function EditCustomer() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [note, setNote] = useState("");

    const { update, isLoading } = useCollection("customers");
    const route = useParams();
    const navigate = useNavigate();

    const { data: customer, isLoading: isFinding } = useFindById(
        "customers",
        route.id
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {
            name,
            phone,
            address,
            note,
        };

        const res = await update(data, route.id);

        if (res?.success) {
            toast.success("Update successfully!!");
            setName("");
            setNote("");
            setPhone("");
            setAddress("");
            navigate("/customer");
        }
    };

    useEffect(() => {
        if (customer && isFinding === false) {
            setName(customer?.name || "");
            setPhone(customer?.phone || "");
            setAddress(customer?.address || "");
            setNote(customer?.note || "");
        }
    }, [customer, isFinding]);

    const inputClass =
        "w-full h-11 px-4 rounded-lg border border-[#E8E5DC] bg-[#FAF9F6] text-sm text-[#303B25] outline-none focus:border-[#303B25] focus:ring-2 focus:ring-[#303B25]/10 transition";

    const labelClass =
        "block text-sm font-semibold text-[#45483B] mb-2";

    return (
        <div className="min-h-screen bg-[#F8F5EF] p-4 sm:p-6">

            <div className="max-w-3xl mx-auto">

                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-[#303B25]">
                        Edit Customer
                    </h1>
                    <p className="text-sm text-[#929184] mt-1">
                        Update your customer information.
                    </p>
                </div>

                {/* Form Card */}
                <div className="bg-white border border-[#E8E5DC] rounded-xl shadow-sm overflow-hidden">

                    <div className="flex items-center gap-3 p-5 border-b border-[#E8E5DC]">
                        <div className="w-10 h-10 rounded-lg bg-[#F3E5E3] flex items-center justify-center text-[#8E5557]">
                            <FaUserEdit size={18} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-[#303B25]">
                                Customer Information
                            </h2>
                            <p className="text-xs text-[#929184]">
                                Modify the details below.
                            </p>
                        </div>
                    </div>

                    {isFinding ? (
                        <div className="flex justify-center items-center py-20">
                            <span className="loading loading-spinner loading-lg text-[#303B25]" />
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="p-5 sm:p-7">

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                {/* Name */}
                                <div>
                                    <label className={labelClass}>
                                        Customer Name *
                                    </label>

                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className={inputClass}
                                        placeholder="Enter customer name"
                                        required
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className={labelClass}>
                                        Phone Number *
                                    </label>

                                    <input
                                        type="text"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        className={inputClass}
                                        placeholder="Enter phone number"
                                        required
                                    />
                                </div>

                                {/* Address */}
                                <div className="sm:col-span-2">
                                    <label className={labelClass}>
                                        Address *
                                    </label>

                                    <input
                                        type="text"
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        className={inputClass}
                                        placeholder="Enter customer address"
                                        required
                                    />
                                </div>

                                {/* Note */}
                                <div className="sm:col-span-2">
                                    <label className={labelClass}>
                                        Note
                                    </label>

                                    <textarea
                                        value={note}
                                        onChange={(e) => setNote(e.target.value)}
                                        className="w-full min-h-28 p-4 rounded-lg border border-[#E8E5DC] bg-[#FAF9F6] text-sm text-[#303B25] outline-none resize-y focus:border-[#303B25] focus:ring-2 focus:ring-[#303B25]/10 transition"
                                        placeholder="Enter additional information..."
                                    />
                                </div>

                            </div>

                            {/* Actions */}
                            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-8 pt-5 border-t border-[#E8E5DC]">

                                <Link
                                    to="/customer"
                                    className="h-11 px-6 flex items-center justify-center rounded-lg border border-[#E8E5DC] text-sm font-medium text-[#55594C] hover:bg-[#F8F5EF] transition"
                                >
                                    Cancel
                                </Link>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="h-11 px-7 rounded-lg bg-[#303B25] text-white text-sm font-semibold hover:bg-[#414D34] transition disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? (
                                        <span className="loading loading-spinner loading-sm" />
                                    ) : (
                                        "Update Customer"
                                    )}
                                </button>

                            </div>

                        </form>
                    )}

                </div>

            </div>
        </div>
    );
}

export default EditCustomer;
