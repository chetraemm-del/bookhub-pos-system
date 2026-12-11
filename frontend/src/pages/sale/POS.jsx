import { useEffect, useState } from "react";
import { BiSearch } from "react-icons/bi";
import {
  FaShoppingCart,
  FaTrash,
  FaPlus,
  FaMinus,
  FaCreditCard,
  FaBoxOpen,
} from "react-icons/fa";
import { useQuery } from "../../hooks/useQuery";
import { apiUrl } from "../../configs/env";
import { useCheckStock } from "../../hooks/useCheckStock";
import Modal from "../../components/Modal";
import toast from "react-hot-toast";
import { useCollection } from "../../hooks/useCollection";
import { formatCurrency } from "../../util/formatCurrency";

function POS() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [carts, setCarts] = useState([]);
  const [totalCost, setTotalCost] = useState(0);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [paidAmount, setPaidAmount] = useState(1);
  const [customer, setCustomer] = useState("");

  const { create, isLoading } = useCollection("sale");
  const { checkStock } = useCheckStock();
  const { data: customers } = useQuery("customers", "", 1, 100);
  const { data: categories } = useQuery("categories", "", 1, 100);
  const { data: products, isLoading: isProductLoading } = useQuery(
    "products",
    search,
    1,
    100,
    false,
    condition,
  );

  const handleAddToCart = async (item) => {
    const exist = carts.find((el) => el.product === item._id);

    if (exist) {
      handleIncrement(item._id);
      return;
    }

    const data = {
      product: item._id,
      name: item.name,
      quantity: 1,
      unitPrice: item.salePrice,
      totalPrice: 1 * item.salePrice,
    };

    const res = await checkStock(data.product, data.quantity);

    if (res?.success) {
      setCarts([...carts, data]);
    }
  };

  const handleIncrement = (id) => {
    const updatedCart = carts.map((el) => {
      if (el.product === id) {
        el.quantity += 1;
        el.totalPrice = el.quantity * el.unitPrice * 1;
      }
      return el;
    });

    setCarts(updatedCart);
  };

  const handleDecrement = (id) => {
    const updatedCart = carts.map((el) => {
      if (el.product === id) {
        el.quantity -= 1;
        el.totalPrice = el.quantity * el.unitPrice * 1;
      }
      return el;
    });

    setCarts(updatedCart);
  };

  const handleRemoveItem = (id) => {
    const updatedCart = carts.filter((el) => el.product !== id);
    setCarts(updatedCart);
  };

  const handleClearCart = () => {
    if (confirm("Are you sure?")) {
      setCarts([]);
    }
  };

  const handleAddPayment = async (e) => {
  e.preventDefault();

  if (carts.length <= 0) {
    toast.error("Please add product to the cart!");
    return;
  }

  const data = {
    customer,
    totalCost,
    paidAmount,
    items: carts,
  };

  const res = await create(data);
  console.log("Create Sale Response:", res);

  if (res) {
    clearForm();
    toast.success("Sale Created successfully!");

    const saleId = res?.result?._id;

    if (saleId) {
      window.open(`/sale/invoice/${saleId}`, "_blank");
    } else {
      console.error("Sale ID not found in response:", res);
      toast.error("Sale created, but Invoice ID was not found!");
    }
  }
};

  function clearForm() {
    setPaidAmount(0);
    setCustomer("");
    setIsOpenModal(false);
    setCarts([]);
  }

  useEffect(() => {
    if (category) {
      setCondition(`category=${category}`);
    } else {
      setCondition("");
    }
  }, [category]);

  useEffect(() => {
    const total = carts.reduce((sum, item) => (sum += item.totalPrice), 0);
    setTotalCost(total);
  }, [carts, totalCost]);

  return (
    <>
      {/* Payment Modal */}
      <Modal open={isOpenModal} title="Add Payment" onClose={clearForm}>
        <form onSubmit={handleAddPayment} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Customer
            </label>
            <select
              className="select select-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
              required
              onChange={(e) => setCustomer(e.target.value)}
              value={customer}
            >
              <option value="">Select Customer</option>
              {customers?.map((el) => (
                <option key={el?._id} value={el?._id}>
                  {el?.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Paid Amount (៛)
            </label>
            <input
              type="number"
              onChange={(e) => setPaidAmount(e.target.value * 1)}
              value={paidAmount}
              className="input input-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
              min={0}
              placeholder="Enter paid amount"
              required
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-gray-600">
              Quick Amount
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setPaidAmount(totalCost)}
                type="button"
                className="btn btn-sm border-[#303B25]/20 bg-[#303B25]/10 text-[#303B25] hover:bg-[#303B25] hover:text-white"
              >
                {formatCurrency(totalCost)}
              </button>
              {[5000, 10000, 20000].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setPaidAmount(amount)}
                  type="button"
                  className="btn btn-sm border-gray-200 bg-white text-gray-600 hover:border-[#303B25] hover:bg-[#303B25] hover:text-white"
                >
                  {formatCurrency(amount)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-lg bg-[#F8F5EF] p-3">
            <div>
              <p className="text-xs text-gray-500">Change Amount</p>
              <p className="mt-1 font-semibold text-[#303B25]">
                {formatCurrency(Math.max(paidAmount - totalCost, 0))}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Due Amount</p>
              <p className="mt-1 font-semibold text-red-600">
                {formatCurrency(Math.max(totalCost - paidAmount, 0))}
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn w-full border-[#303B25] bg-[#303B25] text-white hover:bg-[#3D4B30]"
          >
            <FaCreditCard />
            {isLoading ? "Saving..." : "Save Payment"}
          </button>
        </form>
      </Modal>

      <div className="min-h-screen bg-[#F8F5EF] p-3 sm:p-5">
        {/* Header */}
        <div className="mb-5">
          <h1 className="text-xl font-bold text-[#303B25] sm:text-2xl">
            Point of Sale
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Select products and manage customer purchases
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
          {/* Product Section */}
          <div className="min-w-0 xl:col-span-8">
            {/* Search */}
            <div className="rounded-xl border border-[#E8E4DB] bg-white p-4 shadow-sm">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-semibold text-[#303B25]">Products</h2>
                  <p className="text-xs text-gray-500">
                    Browse and select products
                  </p>
                </div>

                <label className="input input-bordered flex w-full items-center gap-2 border-gray-200 bg-white sm:max-w-xs">
                  <BiSearch size={19} className="text-gray-400" />
                  <input
                    onChange={(e) => setSearch(e.target.value)}
                    type="text"
                    className="grow"
                    value={search}
                    placeholder="Search product..."
                  />
                </label>
              </div>
            </div>

            {/* Categories */}
            <div className="mt-4 rounded-xl border border-[#E8E4DB] bg-white p-3 shadow-sm">
              <div className="mb-3">
                <h3 className="text-sm font-semibold text-[#303B25]">
                  Categories
                </h3>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                <button
                  onClick={() => {
                    setCategory("");
                    setCondition("");
                  }}
                  className={`btn btn-sm shrink-0 rounded-lg ${
                    category === ""
                      ? "border-[#303B25] bg-[#303B25] text-white hover:bg-[#3D4B30]"
                      : "border-gray-200 bg-white text-gray-600 hover:bg-[#F8F5EF]"
                  }`}
                >
                  All
                </button>

                {categories?.map((item) => (
                  <button
                    key={item._id}
                    onClick={() => setCategory(item._id)}
                    className={`btn btn-sm shrink-0 rounded-lg capitalize ${
                      category === item._id
                        ? "border-[#303B25] bg-[#303B25] text-white hover:bg-[#3D4B30]"
                        : "border-gray-200 bg-white text-gray-600 hover:bg-[#F8F5EF]"
                    }`}
                  >
                    {item?.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Grid */}
            {isProductLoading ? (
              <div className="flex h-60 items-center justify-center">
                <span className="loading loading-spinner loading-lg text-[#303B25]" />
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {products?.map((item) => (
                  <button
                    type="button"
                    onClick={() => handleAddToCart(item)}
                    key={item._id}
                    className="group overflow-hidden rounded-xl border border-[#E8E4DB] bg-white text-left shadow-sm transition-all hover:-translate-y-1 hover:border-[#303B25]/40 hover:shadow-md"
                  >
                    <div className="aspect-square overflow-hidden bg-[#F8F5EF] p-2">
                      <img
                        className="h-full w-full rounded-lg object-cover transition-transform group-hover:scale-105"
                        src={
                          item.imageUrl?.startsWith("http")
                            ? item.imageUrl
                            : `${apiUrl}/upload/${item.imageUrl}`
                        }
                        alt={item.name}
                      />
                    </div>

                    <div className="p-3">
                      <p className="line-clamp-2 min-h-10 text-sm font-medium text-[#303B25]">
                        {item?.name}
                      </p>
                      <p className="mt-2 font-bold text-[#303B25]">
                        {formatCurrency(item?.salePrice)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {!isProductLoading && products?.length <= 0 && (
              <div className="mt-4 flex h-48 flex-col items-center justify-center rounded-xl border border-dashed border-[#D9D4C9] bg-white text-gray-400">
                <FaBoxOpen className="mb-2 text-3xl" />
                <p>No products found</p>
              </div>
            )}
          </div>

          {/* Cart Section */}
          <div className="min-w-0 xl:col-span-4">
            <div className="overflow-hidden rounded-xl border border-[#E8E4DB] bg-white shadow-sm xl:sticky xl:top-5">
              {/* Cart Header */}
              <div className="flex items-center justify-between border-b border-[#E8E4DB] bg-[#303B25] p-4 text-white">
                <div className="flex items-center gap-2">
                  <FaShoppingCart />
                  <h2 className="font-semibold">Current Cart</h2>
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
                    {carts.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleClearCart}
                  disabled={carts.length === 0}
                  className="btn btn-xs border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  <FaTrash size={11} />
                  Clear
                </button>
              </div>

              {/* Cart Items */}
              <div className="max-h-[450px] overflow-y-auto p-3">
                {carts.length === 0 ? (
                  <div className="flex min-h-40 flex-col items-center justify-center text-gray-400">
                    <FaShoppingCart className="mb-3 text-3xl text-gray-300" />
                    <p className="text-sm">Your cart is empty</p>
                    <p className="mt-1 text-xs">
                      Select products to add them here
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {carts.map((item) => (
                      <div
                        key={item.product}
                        className="rounded-lg border border-[#E8E4DB] p-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="min-w-0 flex-1 text-sm font-semibold text-[#303B25]">
                            {item?.name}
                          </p>

                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item?.product)}
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-red-500 hover:bg-red-50"
                            title="Remove item"
                          >
                            <FaTrash size={12} />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleDecrement(item?.product)}
                              disabled={item?.quantity === 1}
                              className="flex h-11 w-11 items-center justify-center rounded-md border border-gray-200 text-gray-600 hover:bg-[#F8F5EF] disabled:opacity-40"
                            >
                              <FaMinus size={9} />
                            </button>

                            <span className="min-w-5 text-center text-sm font-semibold text-[#303B25]">
                              {item?.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() => handleIncrement(item?.product)}
                              className="flex h-11 w-11 items-center justify-center rounded-md border border-gray-200 text-gray-600 hover:bg-[#F8F5EF]"
                            >
                              <FaPlus size={9} />
                            </button>
                          </div>

                          <p className="text-sm font-bold text-[#303B25]">
                            {formatCurrency(item?.totalPrice)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Cart Footer */}
              <div className="border-t border-[#E8E4DB] bg-[#F8F5EF] p-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-gray-600">Total</p>
                  <p className="text-xl font-bold text-[#303B25]">
                    {formatCurrency(totalCost)}
                  </p>
                </div>

                {carts.length >= 1 && (
                  <button
                    type="button"
                    onClick={() => setIsOpenModal(true)}
                    className="btn mt-4 w-full border-[#303B25] bg-[#303B25] text-white hover:bg-[#3D4B30]"
                  >
                    <FaCreditCard />
                    Add Payment
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default POS;
