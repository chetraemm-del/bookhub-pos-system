
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCollection } from "../../hooks/useCollection";
import toast from "react-hot-toast";
import { useFindById } from "../../hooks/useFindById";
import { FaBuilding, FaArrowLeft, FaFloppyDisk } from "react-icons/fa6";

function EditSupplier() {
  const [businessName, setBusinessName] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");

  const { update, isLoading } = useCollection("suppliers");
  const route = useParams();
  const navigate = useNavigate();

  const { data: supplier, isLoading: isFinding } = useFindById(
    "suppliers",
    route.id
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      businessName,
      name,
      phone,
      address,
      note,
    };

    const res = await update(data, route.id);

    if (res?.success) {
      toast.success("Update successfully!!");
      setName("");
      setBusinessName("");
      setNote("");
      setPhone("");
      setAddress("");
      navigate("/supplier");
    }
  };

  useEffect(() => {
    if (supplier && isFinding === false) {
      setBusinessName(supplier?.businessName || "");
      setName(supplier?.name || "");
      setPhone(supplier?.phone || "");
      setAddress(supplier?.address || "");
      setNote(supplier?.note || "");
    }
  }, [supplier, isFinding]);

  return (
    <div className="min-h-full bg-[#F8F5EF] p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#303B25]">
          Edit Supplier
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Update supplier information
        </p>
      </div>

      {isFinding ? (
        <div className="flex justify-center py-16">
          <span className="loading loading-spinner loading-lg text-[#303B25]" />
        </div>
      ) : (
        <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-[#e8e3d9] bg-white">
          <div className="flex items-center gap-3 border-b border-[#eeeae2] bg-[#F8F5EF] px-5 py-4">
            <div className="rounded-lg bg-[#E9BFC0] p-3 text-[#303B25]">
              <FaBuilding size={18} />
            </div>
            <div>
              <h2 className="font-semibold text-[#303B25]">
                Supplier Information
              </h2>
              <p className="text-xs text-gray-500">
                Edit the details below
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-5 sm:p-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#303B25]">
                  Business Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="input w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                  placeholder="Enter business name"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#303B25]">
                  Contact Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                  placeholder="Enter contact name"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#303B25]">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                  placeholder="Enter phone number"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#303B25]">
                  Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="input w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                  placeholder="Enter address"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-[#303B25]">
                  Note
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="textarea min-h-28 w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                  placeholder="Enter note (optional)"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
              <Link
                to="/supplier"
                className="btn border-gray-300 bg-white text-gray-600 hover:bg-gray-100"
              >
                <FaArrowLeft size={13} />
                Back
              </Link>

              <button
                type="submit"
                className="btn border-[#303B25] bg-[#303B25] text-white hover:bg-[#414f32]"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <>
                    <FaFloppyDisk size={14} />
                    Update Supplier
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default EditSupplier;
