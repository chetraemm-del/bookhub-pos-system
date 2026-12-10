import React, { useState } from "react";
import { Link } from "react-router-dom";

import { IoPencilSharp } from "react-icons/io5";
import { IoMdTrash } from "react-icons/io";
import { FaPlus, FaSearch, FaBoxOpen } from "react-icons/fa";

import { useQuery } from "../../hooks/useQuery";
import { useCollection } from "../../hooks/useCollection";
import toast from "react-hot-toast";
import { apiUrl } from "../../configs/env";
import { formatCurrency } from "../../util/formatCurrency";

function Product() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [refetch, setRefetch] = useState(false);
  const [type, setType] = useState("");

  const {
    data: product,
    totalPage,
    isLoading,
  } = useQuery("products", search, page, limit, refetch, "", type);

  const { remove, isLoading: isDeleting } = useCollection("products");

  const handleRemove = async (id) => {
    if (confirm("Are you sure?")) {
      const res = await remove(id);

      if (res && isDeleting == false) {
        setRefetch(!refetch);
        toast.success("deleted successfully!");
      }
    }
  };

  const canPrev = page > 1;
  const canNext = !isLoading && totalPage > 0 && page < totalPage;

  return (
    <div className="min-h-full bg-[#F8F5EF] p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#303B25]">Products</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your books and stationery products
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/product/create/book"
            className="btn border-[#303B25] bg-[#303B25] text-white hover:bg-[#414f32]"
          >
            <FaPlus size={11} />
            New Book
          </Link>

          <Link
            to="/product/create/stationery"
            className="btn border-[#E9BFC0] bg-[#E9BFC0] text-[#303B25] hover:bg-[#dfadae]"
          >
            <FaPlus size={11} />
            New Stationery
          </Link>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-[#e8e3d9] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#eeeae2] bg-[#F8F5EF] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
              value={limit}
              className="select select-sm w-full border-gray-200 bg-white text-gray-700 sm:w-24"
            >
              <option value="5">5 rows</option>
              <option value="10">10 rows</option>
              <option value="25">25 rows</option>
              <option value="50">50 rows</option>
              <option value="100">100 rows</option>
            </select>

            <select
              onChange={(e) => {
                setType(e.target.value);
                setPage(1);
              }}
              value={type}
              className="select select-sm w-full border-gray-200 bg-white text-gray-700 sm:w-36"
            >
              <option value="">All Types</option>
              <option value="book">Book</option>
              <option value="stationery">Stationery</option>
            </select>
          </div>

          <label className="input input-sm flex w-full items-center gap-2 border-gray-200 bg-white sm:max-w-xs">
            <FaSearch className="text-gray-400" size={13} />
            <input
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              value={search}
              type="search"
              placeholder="Search products..."
              className="w-full"
            />
          </label>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="table table-sm w-full whitespace-nowrap md:table-md">
            <thead>
              <tr className="bg-white text-xs uppercase text-gray-500">
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Type</th>
                <th>Code</th>
                <th>Cost Price</th>
                <th>Sale Price</th>
                <th>Current Stock</th>
                <th>Note</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            {isLoading ? (
              <tbody>
                <tr>
                  <td colSpan={10} className="py-12 text-center">
                    <span className="loading loading-spinner loading-md text-[#303B25]" />
                  </td>
                </tr>
              </tbody>
            ) : product?.length === 0 ? (
              <tbody>
                <tr>
                  <td colSpan={10} className="py-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-gray-400">
                      <FaBoxOpen size={28} />
                      <p>No products found</p>
                    </div>
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody>
                {product?.map((item, idx) => (
                  <tr
                    className="border-b border-gray-100 text-gray-700 hover:bg-[#F8F5EF]/70"
                    key={item._id}
                  >
                    <td>
                      <img
                        src={
                          item.imageUrl?.startsWith("http")
                            ? item.imageUrl
                            : item.imageUrl
                              ? `${apiUrl}/upload/${item.imageUrl}`
                              : "/placeholder.png"
                        }
                        alt={item?.name || "Product"}
                        onError={(e) => {
                          e.currentTarget.src = "/placeholder.png";
                        }}
                        className="h-12 w-12 rounded-lg border border-gray-100 object-cover"
                      />
                    </td>

                    <td className="font-semibold text-[#303B25]">
                      {item?.name}
                    </td>

                    <td>{item?.category?.name || "-"}</td>

                    <td>
                      <span className="rounded-full bg-[#E9BFC0]/40 px-3 py-1 text-xs font-medium capitalize text-[#303B25]">
                        {item?.type}
                      </span>
                    </td>

                    <td className="text-gray-500">{item?.code}</td>

                    <td className="font-semibold text-gray-700">
                      {formatCurrency(item?.costPrice)}
                    </td>

                    <td className="font-semibold text-[#303B25]">
                      {formatCurrency(item?.salePrice)}
                    </td>

                    <td>
                      <span className="font-semibold text-gray-700">
                        {item?.currentStock}
                      </span>
                    </td>

                    <td className="max-w-xs truncate text-gray-500">
                      {item?.note || "-"}
                    </td>

                    <td>
                      <div className="flex items-center justify-center gap-3">
                        <Link
                          to={`/product/edit/${item._id}`}
                          className="text-lg text-[#303B25] hover:text-[#71845d]"
                        >
                          <IoPencilSharp />
                        </Link>

                        <button
                          onClick={() => handleRemove(item._id)}
                          type="button"
                          disabled={isDeleting}
                          className="text-lg text-red-500 hover:text-red-700 disabled:opacity-50"
                        >
                          <IoMdTrash />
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
            Page {page}
            {totalPage ? ` of ${totalPage}` : ""}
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
              onClick={() =>
                canNext && setPage((p) => Math.min(totalPage, p + 1))
              }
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

export default Product;
