
import { useState } from "react";
import { FaChartLine, FaFilter, FaCalendarAlt } from "react-icons/fa";
import { formatDate } from "../../util/formatDate";
import { formatCurrency } from "../../util/formatCurrency";
import { useSaleReport } from "../../hooks/useSaleReport";

function SaleReport() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [data, setData] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  const { fetchReport } = useSaleReport();

  const handleFiltering = async (e) => {
    e.preventDefault();

    const res = await fetchReport(startDate, endDate);

    if (res) {
      setData(res?.result);
      setTotalAmount(res?.totalAmount);
    }
  };

  const handleClear = () => {
    setStartDate("");
    setEndDate("");
    setData([]);
    setTotalAmount(0);
  };

  const paymentStatusStyle = {
    paid: "bg-green-100 text-green-700",
    due: "bg-red-100 text-red-700",
    partial: "bg-yellow-100 text-yellow-700",
    overpaid: "bg-blue-100 text-blue-700",
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] p-3 sm:p-5">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-xl font-bold text-[#303B25] sm:text-2xl">
          Sale Report
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View sales transactions within a selected date range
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
              Filter Report
            </h2>
            <p className="text-xs text-gray-500">
              Select start and end dates
            </p>
          </div>
        </div>

        <form
          onSubmit={handleFiltering}
          className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <fieldset>
            <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-gray-700">
              <FaCalendarAlt className="text-gray-400" />
              Start Date
            </label>
            <input
              type="date"
              onChange={(e) => setStartDate(e.target.value)}
              value={startDate}
              className="input input-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
              required
            />
          </fieldset>

          <fieldset>
            <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-gray-700">
              <FaCalendarAlt className="text-gray-400" />
              End Date
            </label>
            <input
              type="date"
              onChange={(e) => setEndDate(e.target.value)}
              value={endDate}
              min={startDate || undefined}
              className="input input-bordered w-full border-gray-200 bg-white focus:border-[#303B25] focus:outline-none"
              required
            />
          </fieldset>

          <button
            type="submit"
            className="btn w-full border-[#303B25] bg-[#303B25] text-white hover:bg-[#3D4B30]"
          >
            <FaFilter />
            Filter
          </button>

          <button
            onClick={handleClear}
            type="button"
            className="btn w-full border-gray-200 bg-white text-gray-600 hover:bg-[#F8F5EF]"
          >
            Clear
          </button>
        </form>
      </section>

      {/* Report Table */}
      <section className="mt-5 rounded-xl border border-[#E8E4DB] bg-white p-3 shadow-sm sm:p-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E9BFC0]/40 text-[#303B25]">
              <FaChartLine />
            </div>
            <div>
              <h2 className="font-semibold text-[#303B25]">
                Sales Transactions
              </h2>
              <p className="text-xs text-gray-500">
                {data?.length} records found
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[#E8E4DB]">
          <table className="w-full min-w-[1100px] text-sm">
            <thead>
              <tr className="bg-[#F8F5EF] text-gray-600">
                <th className="whitespace-nowrap p-3 text-left font-semibold">
                  No.
                </th>
                <th className="whitespace-nowrap p-3 text-left font-semibold">
                  Invoice
                </th>
                <th className="whitespace-nowrap p-3 text-left font-semibold">
                  Sale By
                </th>
                <th className="whitespace-nowrap p-3 text-left font-semibold">
                  Customer
                </th>
                <th className="whitespace-nowrap p-3 text-right font-semibold">
                  Total Cost
                </th>
                <th className="whitespace-nowrap p-3 text-right font-semibold">
                  Paid Amount
                </th>
                <th className="whitespace-nowrap p-3 text-right font-semibold">
                  Due Amount
                </th>
                <th className="whitespace-nowrap p-3 text-right font-semibold">
                  Change Amount
                </th>
                <th className="whitespace-nowrap p-3 text-center font-semibold">
                  Payment Status
                </th>
                <th className="whitespace-nowrap p-3 text-left font-semibold">
                  Created Date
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
                    <td className="p-3 text-gray-500">
                      {index + 1}
                    </td>

                    <td className="p-3 font-medium text-[#303B25]">
                      {item?.invoiceNumber}
                    </td>

                    <td className="p-3 capitalize text-gray-600">
                      {item?.user?.username}
                    </td>

                    <td className="p-3 text-gray-600">
                      {item?.customer?.name}
                    </td>

                    <td className="p-3 text-right font-semibold text-[#303B25]">
                      {formatCurrency(item?.totalCost)}
                    </td>

                    <td className="p-3 text-right text-gray-600">
                      {formatCurrency(item?.paidAmount)}
                    </td>

                    <td className="p-3 text-right text-red-600">
                      {formatCurrency(item?.dueAmount)}
                    </td>

                    <td className="p-3 text-right text-gray-600">
                      {formatCurrency(item?.changeAmount)}
                    </td>

                    <td className="p-3 text-center">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold uppercase ${
                          paymentStatusStyle[item?.paymentStatus] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {item?.paymentStatus}
                      </span>
                    </td>

                    <td className="whitespace-nowrap p-3 text-gray-500">
                      {formatDate(item?.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            ) : (
              <tbody>
                <tr>
                  <td
                    colSpan={10}
                    className="p-10 text-center text-gray-400"
                  >
                    No Data!
                  </td>
                </tr>
              </tbody>
            )}
          </table>
        </div>

        {/* Total Amount */}
        <div className="mt-4 flex justify-end">
          <div className="w-full rounded-lg bg-[#F8F5EF] p-4 sm:w-auto sm:min-w-64">
            <p className="text-sm text-gray-500">Total Amount</p>
            <p className="mt-1 text-xl font-bold text-[#303B25]">
              {formatCurrency(totalAmount)}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SaleReport;
