
import React, { useState } from "react";
import { Link } from "react-router-dom";

import { useQuery } from "../../hooks/useQuery";
import { formatDate } from "../../util/formatDate";
import { TbTruckDelivery } from "react-icons/tb";
import { FaCreditCard, FaPlus, FaSearch, FaShoppingCart } from "react-icons/fa";

import PurchasePaymentStatusModal from "./PurchasePaymentStatusModal";
import PurchaseStatusModal from "./PurchaseStatusModal";
import { formatCurrency } from "../../util/formatCurrency";

function Purchase() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [refetch, setRefetch] = useState(false);
  const [editId, setEditId] = useState("");

  const {
    data: purchase,
    totalPage,
    isLoading,
  } = useQuery("purchase", search, page, limit, refetch);

  const [isOpenPaymentStatus, setIsOpenPaymentStatus] = useState(false);
  const [isOpenStatus, setIsOpenStatus] = useState(false);

  const canPrev = page > 1;
  const canNext = !isLoading && totalPage > 0 && page < totalPage;

  const handleClosePaymentModal = () => {
    setIsOpenPaymentStatus(false);
    setRefetch(!refetch);
    setEditId("");
  };

  const handleCloseStatusModal = () => {
    setIsOpenStatus(false);
    setRefetch(!refetch);
    setEditId("");
  };

  const paymentStatusStyle = {
    paid: "bg-green-100 text-green-700",
    due: "bg-red-100 text-red-700",
    partial: "bg-yellow-100 text-yellow-700",
  };

  const purchaseStatusStyle = {
    received: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    ordered: "bg-blue-100 text-blue-700",
    cancel: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-full bg-[#F8F5EF] p-4 sm:p-6">
      <PurchasePaymentStatusModal
        open={isOpenPaymentStatus}
        editId={editId}
        onClose={handleClosePaymentModal}
      />

      <PurchaseStatusModal
        open={isOpenStatus}
        editId={editId}
        onClose={handleCloseStatusModal}
      />

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#303B25]">
            Purchases
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage supplier purchases and payment status
          </p>
        </div>

        <Link
          to="/purchase/create"
          className="btn w-fit border-[#303B25] bg-[#303B25] text-white hover:bg-[#414f32]"
        >
          <FaPlus size={12} />
          New Purchase
        </Link>
      </div>

      {/* Purchase Table */}
      <div className="mt-6 overflow-hidden rounded-xl border border-[#e8e3d9] bg-white">
        {/* Filters */}
        <div className="flex flex-col gap-3 border-b border-[#eeeae2] bg-[#F8F5EF] p-4 sm:flex-row sm:items-center sm:justify-between">
          <select
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
            }}
            value={limit}
            className="select select-sm w-full border-gray-200 bg-white text-gray-700 sm:w-28"
          >
            <option value="10">10 rows</option>
            <option value="25">25 rows</option>
            <option value="50">50 rows</option>
            <option value="100">100 rows</option>
          </select>

          <label className="input input-sm flex w-full items-center gap-2 border-gray-200 bg-white sm:max-w-xs">
            <FaSearch className="text-gray-400" size={13} />
            <input
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              value={search}
              type="search"
              placeholder="Search purchases..."
              className="w-full"
            />
          </label>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="table table-sm w-full whitespace-nowrap md:table-md">
            <thead>
              <tr className="bg-white text-xs uppercase text-gray-500">
                <th>No.</th>
                <th>Supplier</th>
                <th>Purchase By</th>
                <th>Total Cost</th>
                <th>Due Amount</th>
                <th>Paid Amount</th>
                <th>Change Amount</th>
                <th>Payment Status</th>
                <th>Purchase Status</th>
                <th>Purchase Date</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            {isLoading ? (
              <tbody>
                <tr>
                  <td colSpan={11} className="py-12 text-center">
                    <span className="loading loading-spinner loading-md text-[#303B25]" />
                  </td>
                </tr>
              </tbody>
            ) : purchase?.length === 0 ? (
              <tbody>
                <tr>
                  <td colSpan={11} className="py-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-gray-400">
                      <FaShoppingCart size={28} />
                      <p>No purchases found</p>
                    </div>
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody>
                {purchase?.map((item, idx) => (
                  <tr
                    className="border-b border-gray-100 text-gray-700 hover:bg-[#F8F5EF]/70"
                    key={item._id}
                  >
                    <td className="font-medium text-gray-400">
                      {(page - 1) * limit + idx + 1}
                    </td>

                    <td className="font-semibold text-[#303B25]">
                      {item?.supplier?.businessName || "-"}
                    </td>

                    <td>{item?.user?.username || "-"}</td>

                    <td className="font-semibold text-gray-700">
                      {formatCurrency(item?.totalCost)}
                    </td>

                    <td className="font-semibold text-red-600">
                      {formatCurrency(item?.dueAmount)}
                    </td>

                    <td className="font-semibold text-gray-700">
                      {formatCurrency(item?.paidAmount)}
                    </td>

                    <td className="font-semibold text-gray-700">
                      {formatCurrency(item?.changeAmount)}
                    </td>

                    <td>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${
                          paymentStatusStyle[item?.paymentStatus] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {item?.paymentStatus}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${
                          purchaseStatusStyle[item?.purchaseStatus] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {item?.purchaseStatus}
                      </span>
                    </td>

                    <td>{formatDate(item?.purchaseDate)}</td>

                    <td>
                      <div className="flex items-center justify-center gap-3">
                        <button
                          disabled={item?.paymentStatus === "paid"}
                          onClick={() => {
                            setIsOpenPaymentStatus(true);
                            setEditId(item?._id);
                          }}
                          type="button"
                          title="Update payment"
                          className={`text-lg ${
                            item?.paymentStatus === "paid"
                              ? "cursor-not-allowed text-gray-300"
                              : "text-[#71845d] hover:text-[#303B25]"
                          }`}
                        >
                          <FaCreditCard />
                        </button>

                        <button
                          onClick={() => {
                            setIsOpenStatus(true);
                            setEditId(item?._id);
                          }}
                          type="button"
                          disabled={item?.purchaseStatus === "received"}
                          title="Update purchase status"
                          className={`text-xl ${
                            item?.purchaseStatus === "received"
                              ? "cursor-not-allowed text-gray-300"
                              : "text-[#71845d] hover:text-[#303B25]"
                          }`}
                        >
                          <TbTruckDelivery />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            )}
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col gap-3 border-t border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500">
            Page {page}{totalPage ? ` of ${totalPage}` : ""}
          </p>

          <div className="join self-end">
            <button
              className="join-item btn btn-sm border-gray-200 bg-white"
              onClick={() => canPrev && setPage((p) => Math.max(1, p - 1))}
              disabled={!canPrev}
            >
              «
            </button>

            <button className="join-item btn btn-sm border-gray-200 bg-white text-[#303B25]">
              {page}
            </button>

            <button
              className="join-item btn btn-sm border-gray-200 bg-white"
              onClick={() => canNext && setPage((p) => Math.min(totalPage, p + 1))}
              disabled={!canNext}
            >
              »
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Purchase;
