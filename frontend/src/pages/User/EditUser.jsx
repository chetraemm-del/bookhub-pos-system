
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { FaUserEdit, FaUser, FaEnvelope, FaLock, FaUserShield } from "react-icons/fa";
import { useCurrent } from "../../hooks/auth/useCurrent";
import { useFindById } from "../../hooks/useFindById";
import { useCollection } from "../../hooks/useCollection";

function EditUser() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const navigate = useNavigate();
  const route = useParams();

  const { update, isLoading } = useCollection("users");
  const { data: user, isLoading: isFetchingUser } = useCurrent();
  const { data, isLoading: isFetching } = useFindById("users", route.id);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      username,
      email,
      role,
    };

    if (password) {
      data["password"] = password;
    }

    const res = await update(data, route.id);

    if (res) {
      toast.success("Update user successfully!");
      setUsername("");
      setPassword("");
      setEmail("");
      setRole("");
      navigate("/user");
    }
  };

  useEffect(() => {
    if (data && isFetching == false) {
      setUsername(data?.username || "");
      setEmail(data?.email || "");
      setRole(data?.role || "");
    }
  }, [data, isFetching]);

  return (
    <div className="min-h-screen bg-[#F8F5EF] p-3 sm:p-5">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-xl font-bold text-[#303B25] sm:text-2xl">
          Edit User
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Update user information and account permissions
        </p>
      </div>

      {/* Form Card */}
      <div className="max-w-2xl rounded-xl border border-[#E8E4DB] bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-6 flex items-center gap-3 border-b border-[#E8E4DB] pb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#E9BFC0]/40 text-[#303B25]">
            <FaUserEdit className="text-lg" />
          </div>
          <div>
            <h2 className="font-semibold text-[#303B25]">
              User Information
            </h2>
            <p className="text-xs text-gray-500">
              Edit the fields below to update this account
            </p>
          </div>
        </div>

        {isFetching ? (
          <div className="flex h-48 items-center justify-center">
            <span className="loading loading-spinner loading-lg text-[#303B25]" />
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Username */}
            <fieldset className="mb-5">
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-gray-700">
                <FaUser className="text-gray-400" />
                Username <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input input-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                placeholder="Enter username"
                required
              />
            </fieldset>

            {/* Email */}
            <fieldset className="mb-5">
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-gray-700">
                <FaEnvelope className="text-gray-400" />
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input input-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                placeholder="Enter email"
                required
              />
            </fieldset>

            {/* Password */}
            <fieldset className="mb-5">
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-gray-700">
                <FaLock className="text-gray-400" />
                New Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input input-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                placeholder="Enter new password"
              />
              <p className="mt-1.5 text-xs text-gray-400">
                Leave blank if you don't want to change the password
              </p>
            </fieldset>

            {/* Role */}
            <fieldset className="mb-6">
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-gray-700">
                <FaUserShield className="text-gray-400" />
                Role <span className="text-red-500">*</span>
              </label>
              <select
                className="select select-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                onChange={(e) => setRole(e.target.value)}
                value={role}
                required
              >
                <option value="" disabled>
                  Select Role
                </option>
                <option value="cashier">Cashier</option>
                {user?.role === "super" && isFetchingUser == false && (
                  <option value="admin">Admin</option>
                )}
              </select>
            </fieldset>

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-[#E8E4DB] pt-5 sm:flex-row sm:justify-end">
              <Link
                to="/user"
                className="btn w-full border-gray-200 bg-white text-gray-600 hover:bg-[#F8F5EF] sm:w-28"
              >
                Back
              </Link>

              <button
                type="submit"
                className="btn w-full border-[#303B25] bg-[#303B25] text-white hover:bg-[#3D4B30] sm:w-28"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default EditUser;
