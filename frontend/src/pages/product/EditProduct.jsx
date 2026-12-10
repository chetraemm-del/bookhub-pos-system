
import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { useQuery } from "../../hooks/useQuery";
import { useCollection } from "../../hooks/useCollection";
import { useStorage } from "../../hooks/useStorage";
import toast from "react-hot-toast";
import { useFindById } from "../../hooks/useFindById";
import { apiUrl } from "../../configs/env";

import {
  FaBoxOpen,
  FaArrowLeft,
  FaFloppyDisk,
  FaImage,
  FaCloudArrowUp,
} from "react-icons/fa6";

const resolveImageUrl = (imageUrl) => {
  if (!imageUrl) return "";

  return imageUrl.startsWith("http")
    ? imageUrl
    : `${apiUrl}/upload/${imageUrl}`;
};

function EditProduct() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [salePrice, setSalePrice] = useState("");
  const [type, setType] = useState("");
  const [note, setNote] = useState("");
  const [oldImageUrl, setOldImageUrl] = useState("");
  const [oldImagePublicId, setOldImagePublicId] = useState("");

  const route = useParams();
  const navigate = useNavigate();

  const { data: categories } = useQuery("categories", "", 1, 100);
  const { uploadFile, removeFile } = useStorage();
  const { update, isLoading } = useCollection("products");

  const { data: product, isLoading: isFinding } = useFindById(
    "products",
    route.id
  );

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  function handleRemoveImage() {
    setImage(null);
    setPreview(null);
  }

  const handleSubmit = async (e) => {
  e.preventDefault();

  let imageUrl = oldImageUrl;
  let imagePublicId = oldImagePublicId;

  if (image) {
    const res = await uploadFile(image);

    if (!res?.imageUrl) {
      return;
    }

    imageUrl = res.imageUrl;
    imagePublicId = res.imagePublicId;
  }

  const data = {
    name,
    category,
    type,
    salePrice,
    costPrice,
    note,
    imageUrl,
    imagePublicId,
  };

  const newDoc = await update(data, route.id);

  if (newDoc) {
    

    toast.success("Updated successfully!");
    navigate("/product");
  }
};

  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  useEffect(() => {
    if (product && isFinding === false) {
      setName(product?.name || "");
      setCategory(product?.category?._id || "");
      setType(product?.type || "");
      setCostPrice(product?.costPrice || "");
      setSalePrice(product?.salePrice || "");
      setNote(product?.note || "");

      if (product?.imageUrl) {
  setPreview(resolveImageUrl(product.imageUrl));
  setOldImageUrl(product.imageUrl);
  setOldImagePublicId(product.imagePublicId || "");
}
    }
  }, [product, isFinding]);

  return (
    <div className="min-h-full bg-[#F8F5EF] p-4 sm:p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#303B25]">
          Edit Product
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Update your product information
        </p>
      </div>

      {isFinding ? (
        <div className="flex justify-center py-16">
          <span className="loading loading-spinner loading-lg text-[#303B25]" />
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3"
        >
          {/* Product Information */}
          <div className="overflow-hidden rounded-xl border border-[#e8e3d9] bg-white lg:col-span-2">
            <div className="flex items-center gap-3 border-b border-[#eeeae2] bg-[#F8F5EF] px-5 py-4">
              <div className="rounded-lg bg-[#E9BFC0] p-3 text-[#303B25]">
                <FaBoxOpen size={18} />
              </div>

              <div>
                <h2 className="font-semibold text-[#303B25]">
                  Product Information
                </h2>
                <p className="text-xs text-gray-500">
                  Edit product details below
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-7">
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-[#303B25]">
                  Product Name <span className="text-red-500">*</span>
                </label>

                <input
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  required
                  type="text"
                  className="input w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                  placeholder="Enter product name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#303B25]">
                  Category <span className="text-red-500">*</span>
                </label>

                <select
                  required
                  onChange={(e) => setCategory(e.target.value)}
                  value={category}
                  className="select w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                >
                  <option value="" disabled>
                    Choose Category
                  </option>

                  {categories?.map((item) => (
                    <option key={item?._id} value={item?._id}>
                      {item?.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#303B25]">
                  Type <span className="text-red-500">*</span>
                </label>

                <select
                  required
                  onChange={(e) => setType(e.target.value)}
                  value={type}
                  className="select w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                >
                  <option value="" disabled>
                    Choose Type
                  </option>
                  <option value="book">Book</option>
                  <option value="stationery">Stationery</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#303B25]">
                  Cost Price (៛) <span className="text-red-500">*</span>
                </label>

                <input
                  required
                  onChange={(e) => setCostPrice(e.target.value)}
                  value={costPrice}
                  type="number"
                  min="0"
                  className="input w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#303B25]">
                  Sale Price (៛) <span className="text-red-500">*</span>
                </label>

                <input
                  required
                  onChange={(e) => setSalePrice(e.target.value)}
                  value={salePrice}
                  type="number"
                  min="0"
                  className="input w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                  placeholder="0"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-[#303B25]">
                  Note
                </label>

                <textarea
                  className="textarea min-h-28 w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Enter product note (optional)"
                />
              </div>
            </div>
          </div>

          {/* Product Image */}
          <div className="overflow-hidden rounded-xl border border-[#e8e3d9] bg-white">
            <div className="flex items-center gap-3 border-b border-[#eeeae2] bg-[#F8F5EF] px-5 py-4">
              <div className="rounded-lg bg-[#E9BFC0] p-3 text-[#303B25]">
                <FaImage size={18} />
              </div>

              <div>
                <h2 className="font-semibold text-[#303B25]">
                  Product Image
                </h2>
                <p className="text-xs text-gray-500">
                  Upload or change image
                </p>
              </div>
            </div>

            <div className="p-5">
              {preview ? (
                <div className="relative">
                  <img
                    src={preview}
                    alt="Product Preview"
                    className="h-64 w-full rounded-lg border border-gray-100 object-contain"
                  />

                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute right-2 top-2 rounded-full bg-red-500 px-3 py-1.5 text-sm text-white hover:bg-red-600"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <label className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-[#F8F5EF] text-gray-500 transition hover:border-[#303B25] hover:bg-[#f1eee6]">
                  <FaCloudArrowUp size={32} className="mb-3 text-[#303B25]" />

                  <span className="text-sm font-semibold text-[#303B25]">
                    Click to upload an image
                  </span>

                  <span className="mt-1 text-xs text-gray-400">
                    Select an image from your device
                  </span>

                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </label>
              )}

              {image && (
                <p className="mt-3 break-all text-center text-xs text-gray-500">
                  {image.name}
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end lg:col-span-3">
            <Link
              to="/product"
              className="btn border-gray-300 bg-white text-gray-600 hover:bg-gray-100"
            >
              <FaArrowLeft size={13} />
              Cancel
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
                  Update Product
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default EditProduct;
