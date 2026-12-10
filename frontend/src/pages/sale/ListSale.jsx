
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "../../hooks/useQuery";
import { FaCreditCard, FaEye, FaSearch, FaReceipt } from "react-icons/fa";
import { formatDate } from "../../util/formatDate";
import SalePaymentModal from "./SalePaymentModal";
import { formatCurrency } from "../../util/formatCurrency";

function ListSale() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [refetch, setRefetch] = useState(false);
  const [editId, setEditId] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const {
    data: sale,
    totalPage,
    isLoading,
  } = useQuery("sale", search, page, limit, refetch);

  const paymentStatusStyle = {
    paid: "bg-green-100 text-green-700",
    due: "bg-red-100 text-red-700",
    partial: "bg-yellow-100 text-yellow-700",
  };

  return (
    <>
      <SalePaymentModal
        open={isOpen}
        editId={editId}
        onClose={() => {
          setIsOpen(false);
          setEditId("");
          setRefetch(!refetch);
        }}
      />

      <div className="min-h-screen bg-[#F8F5EF] p-3 sm:p-5">
        {/* Header */}
        <div className="mb-5">
          <h1 className="text-xl font-bold text-[#303B25] sm:text-2xl">
            Sale List
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage sales, payments and invoices
          </p>
        </div>

        {/* Table Container */}
        <div className="rounded-xl border border-[#E8E4DB] bg-white p-3 shadow-sm sm:p-5">
          {/* Search and Limit */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <select
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
              value={limit}
              className="select select-sm w-full border-gray-200 bg-white text-gray-700 sm:w-28"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>

            <label className="input input-sm flex w-full items-center gap-2 border-gray-200 bg-white sm:w-64">
              <FaSearch className="text-gray-400" />
              <input
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                value={search}
                type="search"
                placeholder="Search sales..."
                className="grow"
              />
            </label>
          </div>

          {/* Table */}
          <div className="mt-5 overflow-x-auto rounded-lg border border-[#E8E4DB]">
            <table className="w-full min-w-[1100px] text-sm">
              <thead>
                <tr className="bg-[#F8F5EF] text-gray-600">
                  <th className="whitespace-nowrap p-3 text-left font-semibold">
                    No.
                  </th>
                  <th className="whitespace-nowrap p-3 text-left font-semibold">
                    Invoice
                  </th>
                  <th className="whitespace-nowrap p-3 text-left font-semibold">
                    Sale By
                  </th>
                  <th className="whitespace-nowrap p-3 text-left font-semibold">
                    Customer
                  </th>
                  <th className="whitespace-nowrap p-3 text-right font-semibold">
                    Total Cost
                  </th>
                  <th className="whitespace-nowrap p-3 text-right font-semibold">
                    Due Amount
                  </th>
                  <th className="whitespace-nowrap p-3 text-right font-semibold">
                    Paid Amount
                  </th>
                  <th className="whitespace-nowrap p-3 text-right font-semibold">
                    Change Amount
                  </th>
                  <th className="whitespace-nowrap p-3 text-center font-semibold">
                    Payment Status
                  </th>
                  <th className="whitespace-nowrap p-3 text-left font-semibold">
                    Created At
                  </th>
                  <th className="whitespace-nowrap p-3 text-center font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              {sale?.length === 0 && !isLoading && (
                <tbody>
                  <tr>
                    <td colSpan={11} className="p-10 text-center text-gray-400">
                      <div className="flex flex-col items-center gap-2">
                        <FaReceipt className="text-3xl text-gray-300" />
                        <p>No sales found</p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              )}

              {isLoading ? (
                <tbody>
                  <tr>
                    <td colSpan={11} className="p-10 text-center">
                      <span className="loading loading-spinner loading-md text-[#303B25]" />
                    </td>
                  </tr>
                </tbody>
              ) : (
                <tbody>
                  {sale?.map((item, idx) => (
                    <tr
                      className="border-t border-[#E8E4DB] transition-colors hover:bg-[#F8F5EF]/70"
                      key={item?._id || idx}
                    >
                      <td className="p-3 text-gray-500">
                        {(page - 1) * limit + idx + 1}
                      </td>

                      <td className="p-3 font-medium text-[#303B25]">
                        {item?.invoiceNumber}
                      </td>

                      <td className="p-3 text-gray-600">
                        {item?.user?.username}
                      </td>

                      <td className="p-3 text-gray-600">
                        {item?.customer?.name}
                      </td>

                      <td className="p-3 text-right font-semibold text-[#303B25]">
                        {formatCurrency(item?.totalCost)}
                      </td>

                      <td className="p-3 text-right text-red-600">
                        {formatCurrency(item?.dueAmount)}
                      </td>

                      <td className="p-3 text-right text-gray-600">
                        {formatCurrency(item?.paidAmount)}
                      </td>

                      <td className="p-3 text-right text-gray-600">
                        {formatCurrency(item?.changeAmount)}
                      </td>

                      <td className="p-3 text-center">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold uppercase ${
                            paymentStatusStyle[item?.paymentStatus] ||
                            "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {item?.paymentStatus}
                        </span>
                      </td>

                      <td className="whitespace-nowrap p-3 text-gray-500">
                        {formatDate(item?.createdAt)}
                      </td>

                      <td className="p-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            disabled={item?.paymentStatus === "paid"}
                            type="button"
                            onClick={() => {
                              setIsOpen(true);
                              setEditId(item._id);
                            }}
                            title="Update payment"
                            className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                              item?.paymentStatus === "paid"
                                ? "cursor-not-allowed bg-gray-100 text-gray-400"
                                : "bg-[#303B25]/10 text-[#303B25] hover:bg-[#303B25] hover:text-white"
                            }`}
                          >
                            <FaCreditCard />
                          </button>

                          <Link
                            to={`/sale/invoice/${item?._id}`}
                            target="_blank"
                            title="View invoice"
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E9BFC0]/40 text-[#303B25] transition-colors hover:bg-[#E9BFC0]"
                          >
                            <FaEye />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              )}
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-500">
              Page {page} of {totalPage || 1}
            </p>

            <div className="join justify-center sm:justify-end">
              <button
                className="join-item btn btn-sm border-gray-200 bg-white text-gray-600 hover:bg-[#F8F5EF]"
                onClick={() => setPage(page - 1)}
                disabled={page === 1 || isLoading}
              >
                «
              </button>

              <button className="join-item btn btn-sm border-gray-200 bg-[#303B25] text-white hover:bg-[#3D4B30]">
                Page {page}
              </button>

              <button
                className="join-item btn btn-sm border-gray-200 bg-white text-gray-600 hover:bg-[#F8F5EF]"
                onClick={() => setPage(page + 1)}
                disabled={page >= totalPage || isLoading}
              >
                »
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ListSale;
