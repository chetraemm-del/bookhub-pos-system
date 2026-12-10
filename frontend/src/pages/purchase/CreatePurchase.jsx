
import { useEffect, useState } from "react";
import { FaTrash, FaPlus, FaSearch, FaShoppingCart } from "react-icons/fa";
import { useFindOneByCode } from "../../hooks/useFindOneByCode";
import { useQuery } from "../../hooks/useQuery";
import { useCollection } from "../../hooks/useCollection";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { apiUrl } from "../../configs/env";
import { formatCurrency } from "../../util/formatCurrency";

function CreatePurchase() {
  const [productCode, setProductCode] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [unitPrice, setUnitPrice] = useState(0);
  const [total, setTotal] = useState(0);
  const [product, setProduct] = useState({});
  const [carts, setCarts] = useState([]);
  const [totalCost, setTotalCost] = useState(0);

  const [supplier, setSuplier] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [purchaseStatus, setPurchaseStatus] = useState("");
  const [note, setNote] = useState("");

  const { findOneByCode } = useFindOneByCode();
  const { data: suppliers } = useQuery("suppliers", "", 1, 100);
  const { create, isLoading } = useCollection("purchase");
  const navigate = useNavigate();

  const handleSearchProductByCode = async () => {
    if (!productCode) {
      toast.error("Product code is required");
      return;
    }

    const data = await findOneByCode("/products/code", productCode);
    if (data) {
      setUnitPrice(data?.costPrice);
      setProduct(data);
    }
  };

  const handleAddToCart = () => {
    const data = {
      product: product?._id,
      name: product?.name,
      imageUrl: product?.imageUrl,
      quantity: quantity * 1,
      unitPrice: unitPrice * 1,
      totalPrice: total,
    };

    if (data?.quantity <= 0) {
      toast.error("Quantity cannot equal or less than zero");
      return;
    }

    const exist = carts.find((el) => el.product === data.product);
    if (exist) {
      toast.error("You cannot add the same product!");
      return;
    }

    setCarts([...carts, data]);
    clearForm();
  };

  const handleRemoveItemFromCart = (id) => {
    const updateCarts = carts.filter((el) => el.product !== id);
    setCarts(updateCarts);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (carts.length <= 0) {
      toast.error("Please add product to the card!");
      return;
    }

    const data = {
      invoiceNumber,
      purchaseDate,
      purchaseStatus,
      note,
      totalCost,
      supplier,
      items: carts,
    };

    try {
      const res = await create(data);
      if (res) {
        toast.success("Create purchase successfully!");
        navigate("/purchase");
      }
    } catch (error) {
      console.log(error);
    }
  };

  function clearForm() {
    setTotal(0);
    setQuantity(1);
    setUnitPrice(0);
    setProduct({});
    setProductCode("");
  }

  useEffect(() => {
    setTotal(quantity * unitPrice);
  }, [quantity, unitPrice]);

  useEffect(() => {
    const totalPayment = carts.reduce((sum, item) => {
      return sum + item.totalPrice;
    }, 0);
    setTotalCost(totalPayment);
  }, [carts]);

  return (
    <div className="min-h-screen bg-[#F8F5EF] p-3 sm:p-5">
      <div className="mb-5">
        <h1 className="text-xl sm:text-2xl font-bold text-[#303B25]">
          Create Purchase
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Add supplier information and products to your purchase
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Purchase Information */}
        <section className="rounded-xl border border-[#E8E4DB] bg-white p-4 sm:p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E9BFC0]/40 text-[#303B25]">
              <FaShoppingCart />
            </div>
            <div>
              <h2 className="font-semibold text-[#303B25]">
                Purchase Information
              </h2>
              <p className="text-xs text-gray-500">
                Enter the basic purchase details
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <fieldset>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Supplier
              </label>
              <select
                onChange={(e) => setSuplier(e.target.value)}
                value={supplier}
                className="select select-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                required
              >
                <option value="" disabled>
                  Select supplier
                </option>
                {suppliers?.map((el) => (
                  <option key={el._id} value={el?._id}>
                    {el?.businessName}
                  </option>
                ))}
              </select>
            </fieldset>

            <fieldset>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Invoice Number
              </label>
              <input
                type="number"
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
                className="input input-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                placeholder="Enter invoice number"
              />
            </fieldset>

            <fieldset>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Purchase Date
              </label>
              <input
                onChange={(e) => setPurchaseDate(e.target.value)}
                value={purchaseDate}
                type="date"
                required
                className="input input-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
              />
            </fieldset>

            <fieldset>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Purchase Status
              </label>
              <select
                required
                className="select select-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                value={purchaseStatus}
                onChange={(e) => setPurchaseStatus(e.target.value)}
              >
                <option value="" disabled>
                  Select purchase status
                </option>
                <option value="received">Received</option>
                <option value="pending">Pending</option>
                <option value="ordered">Ordered</option>
              </select>
            </fieldset>

            <fieldset className="sm:col-span-2 xl:col-span-4">
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Note
              </label>
              <textarea
                onChange={(e) => setNote(e.target.value)}
                value={note}
                rows={3}
                className="textarea textarea-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                placeholder="Enter note..."
              />
            </fieldset>
          </div>
        </section>

        {/* Product Details */}
        <section className="rounded-xl border border-[#E8E4DB] bg-white p-4 sm:p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E9BFC0]/40 text-[#303B25]">
              <FaShoppingCart />
            </div>
            <div>
              <h2 className="font-semibold text-[#303B25]">
                Product Details
              </h2>
              <p className="text-xs text-gray-500">
                Search products and add them to the purchase list
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
            {/* Product Form */}
            <div className="space-y-4 xl:col-span-4">
              <fieldset>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Product Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    onChange={(e) => setProductCode(e.target.value)}
                    value={productCode}
                    className="input input-bordered min-w-0 flex-1 border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                    placeholder="e.g. 00001"
                  />
                  <button
                    onClick={handleSearchProductByCode}
                    type="button"
                    className="btn border-[#303B25] bg-[#303B25] text-white hover:bg-[#3D4B30]"
                  >
                    <FaSearch />
                  </button>
                </div>
              </fieldset>

              {product?._id && (
                <div className="rounded-lg border border-[#E8E4DB] bg-[#F8F5EF] p-3">
                  <p className="text-xs text-gray-500">Selected Product</p>
                  <p className="mt-1 font-semibold text-[#303B25]">
                    {product?.name}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <fieldset>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    onChange={(e) => setQuantity(e.target.value)}
                    value={quantity}
                    className="input input-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
                  />
                </fieldset>

                <fieldset>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Unit Price (៛)
                  </label>
                  <input
                    type="number"
                    disabled
                    value={unitPrice}
                    className="input input-bordered w-full border-gray-200 bg-gray-100"
                  />
                </fieldset>
              </div>

              <div className="rounded-lg bg-[#F8F5EF] p-4">
                <p className="text-sm text-gray-500">Item Total</p>
                <p className="mt-1 text-2xl font-bold text-[#303B25]">
                  {formatCurrency(total)}
                </p>
              </div>

              <button
                onClick={handleAddToCart}
                type="button"
                className="btn w-full border-[#303B25] bg-[#303B25] text-white hover:bg-[#3D4B30]"
              >
                <FaPlus />
                Add Product
              </button>
            </div>

            {/* Cart Table */}
            <div className="min-w-0 xl:col-span-8">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-semibold text-[#303B25]">
                  Purchase Items
                </h3>
                <span className="rounded-full bg-[#E9BFC0]/40 px-3 py-1 text-xs font-medium text-[#303B25]">
                  {carts.length} Items
                </span>
              </div>

              <div className="overflow-x-auto rounded-lg border border-[#E8E4DB]">
                <table className="w-full min-w-[650px] text-sm">
                  <thead>
                    <tr className="bg-[#F8F5EF] text-gray-600">
                      <th className="p-3 text-left font-semibold">Image</th>
                      <th className="p-3 text-left font-semibold">Product</th>
                      <th className="p-3 text-right font-semibold">Unit Price</th>
                      <th className="p-3 text-right font-semibold">Qty</th>
                      <th className="p-3 text-right font-semibold">Total</th>
                      <th className="p-3 text-center font-semibold">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {carts.length > 0 ? (
                      carts.map((el) => (
                        <tr
                          key={el.product}
                          className="border-t border-[#E8E4DB] hover:bg-[#F8F5EF]/60"
                        >
                          <td className="p-3">
                            <img
                              className="h-10 w-10 rounded-md border border-gray-100 object-cover"
                              src={`${apiUrl}/upload/${el.imageUrl}`}
                              alt={el.name}
                            />
                          </td>
                          <td className="p-3 font-medium text-[#303B25]">
                            {el?.name}
                          </td>
                          <td className="p-3 text-right text-gray-600">
                            {formatCurrency(el?.unitPrice)}
                          </td>
                          <td className="p-3 text-right text-gray-600">
                            {el?.quantity}
                          </td>
                          <td className="p-3 text-right font-semibold text-[#303B25]">
                            {formatCurrency(el?.totalPrice)}
                          </td>
                          <td className="p-3 text-center">
                            <button
                              type="button"
                              onClick={() => handleRemoveItemFromCart(el.product)}
                              className="btn btn-sm btn-ghost text-red-500 hover:bg-red-50"
                              title="Remove product"
                            >
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="p-8 text-center text-gray-400">
                          No products added yet
                        </td>
                      </tr>
                    )}
                  </tbody>

                  <tfoot>
                    <tr className="border-t border-[#E8E4DB] bg-[#F8F5EF]">
                      <td
                        colSpan="4"
                        className="p-4 text-right font-semibold text-gray-600"
                      >
                        Total Cost
                      </td>
                      <td colSpan="2" className="p-4 text-right text-lg font-bold text-[#303B25]">
                        {formatCurrency(totalCost)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link to="/purchase" className="w-full sm:w-auto">
            <button
              type="button"
              className="btn w-full border-gray-300 bg-white text-gray-600 hover:bg-gray-100 sm:w-28"
            >
              Back
            </button>
          </Link>

          <button
            type="submit"
            disabled={isLoading}
            className="btn w-full border-[#303B25] bg-[#303B25] text-white hover:bg-[#3D4B30] disabled:opacity-60 sm:w-28"
          >
            {isLoading ? "Saving..." : "Save Purchase"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePurchase;
