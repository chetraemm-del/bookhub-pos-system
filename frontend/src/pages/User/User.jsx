
import { Link } from "react-router-dom";
import { useQuery } from "../../hooks/useQuery";
import { IoPencilSharp } from "react-icons/io5";
import { IoMdTrash } from "react-icons/io";
import { useState } from "react";
import { useCollection } from "../../hooks/useCollection";
import toast from "react-hot-toast";
import { FaSearch, FaUserPlus, FaUsers } from "react-icons/fa";

function User() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [refetch, setRefetch] = useState(false);

  const {
    data: users,
    totalPage,
    isLoading,
  } = useQuery("users", search, page, limit, refetch);

  const { remove, isLoading: isDeleting } = useCollection("users");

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
    <div className="min-h-screen bg-[#F8F5EF] p-3 sm:p-5">
      {/* Header */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#303B25] sm:text-2xl">
            User Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage system users and their roles
          </p>
        </div>

        <Link
          to="/user/create"
          className="btn w-full border-[#303B25] bg-[#303B25] text-white hover:bg-[#3D4B30] sm:w-fit"
        >
          <FaUserPlus />
          New User
        </Link>
      </div>

      {/* User Table */}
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
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>

          <label className="input input-sm flex w-full items-center gap-2 border-gray-200 bg-white sm:w-64">
            <FaSearch className="text-gray-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search users..."
              className="grow"
            />
          </label>
        </div>

        {/* Table */}
        <div className="mt-5 overflow-x-auto rounded-lg border border-[#E8E4DB]">
          <table className="w-full min-w-[650px] text-sm">
            <thead>
              <tr className="bg-[#F8F5EF] text-gray-600">
                <th className="p-3 text-left font-semibold">No.</th>
                <th className="p-3 text-left font-semibold">Username</th>
                <th className="p-3 text-left font-semibold">Email</th>
                <th className="p-3 text-left font-semibold">Role</th>
                <th className="p-3 text-center font-semibold">Actions</th>
              </tr>
            </thead>

            {!isLoading && (!users || users.length === 0) && (
              <tbody>
                <tr>
                  <td colSpan={5} className="p-10 text-center text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <FaUsers className="text-3xl text-gray-300" />
                      <p>No users found</p>
                    </div>
                  </td>
                </tr>
              </tbody>
            )}

            {isLoading ? (
              <tbody>
                <tr>
                  <td colSpan={5} className="p-10 text-center">
                    <span className="loading loading-spinner loading-md text-[#303B25]" />
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody>
                {users?.map((item, idx) => (
                  <tr
                    className="border-t border-[#E8E4DB] transition-colors hover:bg-[#F8F5EF]/70"
                    key={item?._id || idx}
                  >
                    <td className="p-3 text-gray-500">
                      {(page - 1) * limit + idx + 1}
                    </td>

                    <td className="p-3 font-medium text-[#303B25]">
                      {item?.username}
                    </td>

                    <td className="break-all p-3 text-gray-600">
                      {item?.email}
                    </td>

                    <td className="p-3">
                      <span className="inline-flex rounded-full bg-[#E9BFC0]/40 px-3 py-1 text-xs font-semibold capitalize text-[#303B25]">
                        {item?.role}
                      </span>
                    </td>

                    <td className="p-3">
                      <div className="flex items-center justify-center gap-2">
                        <Link
                          to={`/user/edit/${item._id}`}
                          title="Edit user"
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#303B25]/10 text-[#303B25] transition-colors hover:bg-[#303B25] hover:text-white"
                        >
                          <IoPencilSharp />
                        </Link>

                        <button
                          onClick={() => handleDelete(item._id)}
                          type="button"
                          disabled={isDeleting}
                          title="Delete user"
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors hover:bg-red-500 hover:text-white disabled:opacity-50"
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
  );
}

export default User;
