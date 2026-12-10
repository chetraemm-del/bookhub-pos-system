
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "../../hooks/useQuery";
import { IoPencilSharp } from "react-icons/io5";
import { IoMdTrash } from "react-icons/io";
import { FaPlus, FaHandshake } from "react-icons/fa";
import { useCollection } from "../../hooks/useCollection";
import toast from "react-hot-toast";

function Supplier() {
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(5);
    const [refetch, setRefetch] = useState(false);

    const {
        data: suppliers,
        totalPage,
        isLoading,
    } = useQuery("suppliers", search, page, limit, refetch);

    const { remove, isLoading: isDeleting } = useCollection("suppliers");

    const handleDelete = async (id) => {
        if (confirm("Are you sure! you want to delete?")) {
            const res = await remove(id);

            if (res && isDeleting == false) {
                setRefetch(!refetch);
                toast.success("deleted successfully!");
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#F8F5EF] p-4 sm:p-6">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    <div>
                        <h1 className="text-2xl font-bold text-[#303B25]">
                            Suppliers
                        </h1>
                        <p className="text-sm text-[#929184] mt-1">
                            Manage your business suppliers.
                        </p>
                    </div>

                    <Link
                        to="/supplier/create"
                        className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#303B25] text-white text-sm font-medium hover:bg-[#414D34] transition-colors w-full sm:w-fit"
                    >
                        <FaPlus size={12} />
                        New Supplier
                    </Link>

                </div>

                {/* Supplier Table */}
                <div className="mt-6 bg-white border border-[#E8E5DC] rounded-xl overflow-hidden shadow-sm">

                    {/* Table Header */}
                    <div className="p-4 sm:p-5 border-b border-[#E8E5DC] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-[#EAEDE3] flex items-center justify-center text-[#303B25]">
                                <FaHandshake size={18} />
                            </div>

                            <div>
                                <h2 className="font-semibold text-[#303B25]">
                                    Supplier List
                                </h2>
                                <p className="text-xs text-[#929184]">
                                    View and manage suppliers
                                </p>
                            </div>
                        </div>

                        {/* Search and Limit */}
                        <div className="flex flex-col sm:flex-row gap-3">

                            <select
                                onChange={(e) => {
                                    setLimit(e.target.value);
                                    setPage(1);
                                }}
                                value={limit}
                                className="h-10 px-3 rounded-lg border border-[#E8E5DC] bg-[#FAF9F6] text-sm text-[#55594C] outline-none focus:border-[#303B25]"
                            >
                                <option value="5">5 per page</option>
                                <option value="10">10 per page</option>
                                <option value="25">25 per page</option>
                                <option value="50">50 per page</option>
                                <option value="100">100 per page</option>
                            </select>

                            <input
                                type="search"
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setPage(1);
                                }}
                                placeholder="Search suppliers..."
                                className="h-10 w-full sm:w-56 px-4 rounded-lg border border-[#E8E5DC] bg-[#FAF9F6] text-sm outline-none focus:border-[#303B25] focus:ring-2 focus:ring-[#303B25]/10"
                            />

                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">

                        <table className="w-full text-sm text-left whitespace-nowrap">

                            <thead className="bg-[#F8F5EF] text-[#77796F]">
                                <tr>
                                    <th className="px-5 py-4 font-semibold">No.</th>
                                    <th className="px-5 py-4 font-semibold">Business Name</th>
                                    <th className="px-5 py-4 font-semibold">Contact Name</th>
                                    <th className="px-5 py-4 font-semibold">Phone</th>
                                    <th className="px-5 py-4 font-semibold">Address</th>
                                    <th className="px-5 py-4 font-semibold">Note</th>
                                    <th className="px-5 py-4 font-semibold text-center">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-[#E8E5DC] text-[#55594C]">

                                {isLoading ? (
                                    <tr>
                                        <td colSpan={7} className="py-12 text-center">
                                            <span className="loading loading-spinner loading-md text-[#303B25]" />
                                        </td>
                                    </tr>
                                ) : suppliers?.length > 0 ? (
                                    suppliers.map((item, idx) => (
                                        <tr
                                            key={item._id}
                                            className="hover:bg-[#FAF9F6] transition-colors"
                                        >
                                            <td className="px-5 py-4 text-[#929184]">
                                                {(page - 1) * Number(limit) + idx + 1}
                                            </td>

                                            <td className="px-5 py-4 font-semibold text-[#303B25]">
                                                {item?.businessName || "-"}
                                            </td>

                                            <td className="px-5 py-4">
                                                {item?.name || "-"}
                                            </td>

                                            <td className="px-5 py-4">
                                                {item?.phone || "-"}
                                            </td>

                                            <td className="px-5 py-4">
                                                {item?.address || "-"}
                                            </td>

                                            <td className="px-5 py-4">
                                                {item?.note || "-"}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center justify-center gap-2">

                                                    <Link
                                                        to={`/supplier/edit/${item._id}`}
                                                        title="Edit supplier"
                                                        className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#EAEDE3] text-[#303B25] hover:bg-[#303B25] hover:text-white transition-colors"
                                                    >
                                                        <IoPencilSharp size={17} />
                                                    </Link>

                                                    <button
                                                        onClick={() => handleDelete(item._id)}
                                                        type="button"
                                                        disabled={isDeleting}
                                                        title="Delete supplier"
                                                        className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#F3E5E3] text-[#A65C5C] hover:bg-[#A65C5C] hover:text-white transition-colors disabled:opacity-50"
                                                    >
                                                        <IoMdTrash size={17} />
                                                    </button>

                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="py-12 text-center">
                                            <div className="flex flex-col items-center gap-2">
                                                <FaHandshake className="text-3xl text-[#C7C7B9]" />
                                                <p className="font-medium text-[#55594C]">
                                                    No suppliers found
                                                </p>
                                                <p className="text-xs text-[#929184]">
                                                    Try another search keyword.
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}

                            </tbody>
                        </table>

                    </div>

                    {/* Pagination */}
                    <div className="p-4 border-t border-[#E8E5DC] flex flex-col sm:flex-row items-center justify-between gap-3">

                        <p className="text-xs text-[#929184]">
                            Page {page} of {totalPage || 1}
                        </p>

                        <div className="flex items-center gap-2">

                            <button
                                onClick={() => setPage((prev) => prev - 1)}
                                disabled={page === 1 || isLoading}
                                className="px-4 py-2 rounded-lg border border-[#E8E5DC] text-sm text-[#55594C] hover:bg-[#F8F5EF] disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                Previous
                            </button>

                            <button
                                onClick={() => setPage((prev) => prev + 1)}
                                disabled={page >= (totalPage || 1) || isLoading}
                                className="px-4 py-2 rounded-lg bg-[#303B25] text-white text-sm hover:bg-[#414D34] disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                Next
                            </button>

                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Supplier;
