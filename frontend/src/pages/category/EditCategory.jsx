
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCollection } from "../../hooks/useCollection";
import toast from "react-hot-toast";
import { useFindById } from "../../hooks/useFindById";
import { FaLayerGroup, FaArrowLeft, FaFloppyDisk } from "react-icons/fa6";

function EditCategory() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [note, setNote] = useState("");

  const navigate = useNavigate();
  const route = useParams();

  const { update, isLoading } = useCollection("categories");
  const { data: category, isLoading: isFinding } = useFindById(
    "categories",
    route.id
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name,
      type,
      note,
    };

    const res = await update(data, route.id);

    if (res?.success) {
      toast.success("Update successfully!!");
      setName("");
      setNote("");
      setType("");
      navigate("/category");
    }
  };

  useEffect(() => {
    if (category && isFinding === false) {
      setName(category?.name || "");
      setType(category?.type || "");
      setNote(category?.note || "");
    }
  }, [category, isFinding]);

  return (
    <div className="min-h-full bg-[#F8F5EF] p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#303B25]">
          Edit Category
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Update category information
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
              <FaLayerGroup size={18} />
            </div>

            <div>
              <h2 className="font-semibold text-[#303B25]">
                Category Information
              </h2>
              <p className="text-xs text-gray-500">
                Edit the details below
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-5 sm:p-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="category-name"
                  className="mb-2 block text-sm font-semibold text-[#303B25]"
                >
                  Category Name <span className="text-red-500">*</span>
                </label>

                <input
                  id="category-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                  placeholder="Enter category name"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="category-type"
                  className="mb-2 block text-sm font-semibold text-[#303B25]"
                >
                  Category Type <span className="text-red-500">*</span>
                </label>

                <select
                  id="category-type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="select w-full border-gray-200 bg-white text-gray-700 focus:border-[#303B25] focus:outline-none"
                  required
                >
                  <option value="">Select type</option>
                  <option value="book">Book</option>
                  <option value="stationery">Stationery</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="category-note"
                  className="mb-2 block text-sm font-semibold text-[#303B25]"
                >
                  Note
                </label>

                <textarea
                  id="category-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="textarea min-h-28 w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                  placeholder="Enter note (optional)"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
              <Link
                to="/category"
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
                    Update Category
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

export default EditCategory;
