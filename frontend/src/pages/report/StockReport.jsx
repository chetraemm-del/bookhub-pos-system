
import { useState } from "react";
import {
  FaFilter,
  FaBoxOpen,
  FaWarehouse,
} from "react-icons/fa";
import { useStockReport } from "../../hooks/useStockReport";
import { apiUrl } from "../../configs/env";
import { formatCurrency } from "../../util/formatCurrency";

function StockReport() {
  const [stockQty, setStockQty] = useState("");
  const [data, setData] = useState([]);

  const { fetchReport } = useStockReport();

  const handleFiltering = async (e) => {
    e.preventDefault();

    const res = await fetchReport(stockQty);

    if (res) {
      setData(res?.result);
    }
  };

  const handleClear = () => {
    setStockQty("");
    setData([]);
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] p-3 sm:p-5">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-xl font-bold text-[#303B25] sm:text-2xl">
          Stock Report
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor product inventory and stock levels
        </p>
      </div>

      {/* Filter Section */}
      <section className="rounded-xl border border-[#E8E4DB] bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E9BFC0]/40 text-[#303B25]">
            <FaFilter />
          </div>
          <div>
            <h2 className="font-semibold text-[#303B25]">
              Filter Stock
            </h2>
            <p className="text-xs text-gray-500">
              Find products based on stock quantity
            </p>
          </div>
        </div>

        <form
          onSubmit={handleFiltering}
          className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <fieldset>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Stock Quantity
            </label>
            <select
              required
              onChange={(e) => setStockQty(e.target.value)}
              value={stockQty}
              className="select select-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
            >
              <option value="">Select Stock Quantity</option>
              <option value="5">Quantity less than 5</option>
              <option value="10">Quantity less than 10</option>
              <option value="20">Quantity less than 20</option>
              <option value="40">Quantity less than 40</option>
              <option value="60">Quantity less than 60</option>
              <option value="80">Quantity less than 80</option>
              <option value="100">Quantity less than 100</option>
              <option value="500">Quantity less than 500</option>
              <option value="1000">Quantity less than 1000</option>
            </select>
          </fieldset>

          <div className="flex gap-2">
            <button
              type="submit"
              className="btn flex-1 border-[#303B25] bg-[#303B25] text-white hover:bg-[#3D4B30] sm:flex-none"
            >
              <FaFilter />
              Filter
            </button>

            <button
              onClick={handleClear}
              type="button"
              className="btn flex-1 border-gray-200 bg-white text-gray-600 hover:bg-[#F8F5EF] sm:flex-none"
            >
              Clear
            </button>
          </div>
        </form>
      </section>

      {/* Stock Table */}
      <section className="mt-5 rounded-xl border border-[#E8E4DB] bg-white p-3 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E9BFC0]/40 text-[#303B25]">
            <FaWarehouse />
          </div>
          <div>
            <h2 className="font-semibold text-[#303B25]">
              Product Inventory
            </h2>
            <p className="text-xs text-gray-500">
              {data?.length} products found
            </p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[#E8E4DB]">
          <table className="w-full min-w-[750px] text-sm">
            <thead>
              <tr className="bg-[#F8F5EF] text-gray-600">
                <th className="p-3 text-left font-semibold">Image</th>
                <th className="p-3 text-left font-semibold">Name</th>
                <th className="p-3 text-left font-semibold">Code</th>
                <th className="p-3 text-left font-semibold">Category</th>
                <th className="p-3 text-right font-semibold">Cost Price</th>
                <th className="p-3 text-right font-semibold">Sale Price</th>
                <th className="p-3 text-center font-semibold">
                  Current Stock
                </th>
              </tr>
            </thead>

            {data?.length > 0 ? (
              <tbody>
                {data?.map((item, index) => (
                  <tr
                    key={item?._id || index}
                    className="border-t border-[#E8E4DB] transition-colors hover:bg-[#F8F5EF]/70"
                  >
                    <td className="p-3">
                      <img
                        className="h-11 w-11 rounded-lg border border-gray-100 object-cover"
                        src={`${apiUrl}/upload/${item?.imageUrl}`}
                        alt={item?.name}
                      />
                    </td>

                    <td className="p-3 font-medium text-[#303B25]">
                      {item?.name}
                    </td>

                    <td className="p-3 text-gray-500">
                      {item?.code}
                    </td>

                    <td className="p-3 text-gray-600">
                      {item?.category?.name}
                    </td>

                    <td className="p-3 text-right text-gray-600">
                      {formatCurrency(item?.costPrice)}
                    </td>

                    <td className="p-3 text-right font-medium text-[#303B25]">
                      {formatCurrency(item?.salePrice)}
                    </td>

                    <td className="p-3 text-center">
                      <span
                        className={`inline-flex min-w-10 justify-center rounded-full px-3 py-1 text-xs font-semibold ${
                          item?.currentStock < 5
                            ? "bg-red-100 text-red-700"
                            : item?.currentStock < 20
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                        }`}
                      >
                        {item?.currentStock}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            ) : (
              <tbody>
                <tr>
                  <td
                    colSpan={7}
                    className="p-10 text-center text-gray-400"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <FaBoxOpen className="text-3xl text-gray-300" />
                      <p>No Data!</p>
                    </div>
                  </td>
                </tr>
              </tbody>
            )}
          </table>
        </div>
      </section>
    </div>
  );
}

export default StockReport;
