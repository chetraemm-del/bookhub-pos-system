
import { HiCurrencyDollar, HiDocumentCurrencyDollar } from "react-icons/hi2";
import { FaFileInvoiceDollar, FaPeopleGroup, FaUser, FaHandshake, FaFileInvoice } from "react-icons/fa6";
import { useCurrent } from "../hooks/auth/useCurrent";
import { useGeneralReport } from "../hooks/useGeneralReport";
import { formatDate } from "../util/formatDate";
import { formatCurrency } from "../util/formatCurrency";
import RevenueChart from "../components/RevenueChart";

function StatCard({ title, value, icon, accent = "green" }) {
    const styles = {
        sage: "bg-[#E8EBDD] text-[#303D27]",
        rose: "bg-[#F6E8E7] text-[#8E5557]",
        gold: "bg-[#F5EEDC] text-[#806B3D]",
        green: "bg-[#91A582]/20 text-[#405735]",
    };

    return (
        <div className="min-w-0 rounded-xl border border-[#E8E5DC] bg-white p-5 flex items-center justify-between gap-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="min-w-0">
                <p className="text-sm font-medium text-[#89877F]">
                    {title}
                </p>
                <h2 className="mt-3 truncate text-2xl font-bold tracking-tight text-[#303D27]">
                    {value ?? 0}
                </h2>
            </div>

            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${styles[accent]}`}>
                {icon}
            </div>
        </div>
    );
}

function Dashboard() {
    const { data: user } = useCurrent();
    const { data: report, isLoading } = useGeneralReport();

    const reportData = report || {};

    return (
        <div className="min-h-screen bg-[#F7F4EE] p-3 sm:p-6">

            <div className="max-w-7xl mx-auto space-y-6">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                        <p className="text-sm text-[#929184]">
                            Overview
                        </p>
                        <h1 className="text-2xl sm:text-3xl font-bold text-[#303B25]">
                            Welcome back, {user?.username || "User"}
                        </h1>
                    </div>

                    <p className="text-sm text-[#929184]">
                        BookHub Management
                    </p>
                </div>

                {isLoading ? (
                    <div className="flex justify-center items-center py-24">
                        <span className="loading loading-spinner loading-lg text-[#303B25]" />
                    </div>
                ) : (
                    <>
                        {/* Main Statistics */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                            <StatCard
                                title="Today's Revenue"
                                value={formatCurrency(reportData.totalSaleToday ?? 0)}
                                icon={<HiCurrencyDollar />}
                                accent="sage"
                            />

                            <StatCard
                                title="Due Invoice"
                                value={formatCurrency(reportData.totalDueAmountSale ?? 0)}
                                icon={<FaFileInvoiceDollar />}
                                accent="rose"
                            />

                            <StatCard
                                title="Due Purchase"
                                value={formatCurrency(reportData.totalDueAmountPurchase ?? 0)}
                                icon={<HiDocumentCurrencyDollar />}
                                accent="gold"
                            />

                            <StatCard
                                title="Monthly Revenue"
                                value={formatCurrency(reportData.totalMonthlySale ?? 0)}
                                icon={<HiCurrencyDollar />}
                                accent="green"
                            />

                        </div>

                        {/* Customers and Summary */}
                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

                            {/* Recent Customers */}
                            <div className="xl:col-span-2 bg-white border border-[#E8E5DC] rounded-xl overflow-hidden">

                                <div className="flex items-center justify-between p-5 border-b border-[#E8E5DC]">
                                    <div>
                                        <h2 className="font-bold text-[#303B25]">
                                            Recent Customers
                                        </h2>
                                        <p className="text-xs text-[#929184] mt-1">
                                            Your latest five customers
                                        </p>
                                    </div>

                                    <FaPeopleGroup className="text-xl text-[#303B25]" />
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left whitespace-nowrap">
                                        <thead className="bg-[#F0EDE5] text-[#89877F]">
                                            <tr>
                                                <th className="px-5 py-3">No.</th>
                                                <th className="px-5 py-3">Name</th>
                                                <th className="px-5 py-3">Phone</th>
                                                <th className="px-5 py-3">Address</th>
                                                <th className="px-5 py-3">Date</th>
                                            </tr>
                                        </thead>

                                        <tbody className="divide-y divide-[#E8E5DC] text-[#55594C]">
                                            {reportData.lastFiveCustomers?.length ? (
                                                reportData.lastFiveCustomers.map((item, idx) => (
                                                    <tr key={item._id || idx} className="hover:bg-[#FAF9F6]">
                                                        <td className="px-5 py-3">{idx + 1}</td>
                                                        <td className="px-5 py-3 font-medium">{item.name || "-"}</td>
                                                        <td className="px-5 py-3">{item.phone || "-"}</td>
                                                        <td className="px-5 py-3">{item.address || "-"}</td>
                                                        <td className="px-5 py-3">
                                                            {item.createdAt ? formatDate(item.createdAt) : "-"}
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="5" className="px-5 py-8 text-center text-[#929184]">
                                                        No recent customers
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Business Summary */}
                            <div className="bg-[#303B25] rounded-xl p-5 text-white">

                                <h2 className="font-semibold text-lg mb-5">
                                    Business Summary
                                </h2>

                                <div className="space-y-5">

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-[#E8EBDD]/15 text-[#E8EBDD] flex items-center justify-center">
                                                <FaUser />
                                            </div>
                                            <span className="text-sm text-[#D9D6C9]">
                                                Customers
                                            </span>
                                        </div>
                                        <span className="font-bold">
                                            {reportData.totalCustomers ?? 0}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-[#D6B878]/20 text-[#D6B878] flex items-center justify-center">
                                                <FaHandshake />
                                            </div>
                                            <span className="text-sm text-[#D9D6C9]">
                                                Suppliers
                                            </span>
                                        </div>
                                        <span className="font-bold">
                                            {reportData.totalSuppliers ?? 0}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-[#91A582]/20 text-[#C9D4BD] flex items-center justify-center">
                                                <FaFileInvoice />
                                            </div>
                                            <span className="text-sm text-[#D9D6C9]">
                                                Purchase Due
                                            </span>
                                        </div>
                                        <span className="font-bold">
                                            {formatCurrency(reportData.totalPurchaseDue ?? 0)}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-[#DDA6A5]/20 flex items-center justify-center text-[#DDA6A5]">
                                                <FaFileInvoice />
                                            </div>
                                            <span className="text-sm text-[#D9D6C9]">
                                                Sales Due
                                            </span>
                                        </div>
                                        <span className="font-bold text-[#E9BFC0]">
                                            {formatCurrency(reportData.totalSaleDue ?? 0)}
                                        </span>
                                    </div>

                                </div>
                            </div>

                        </div>

                        {/* Sales and Revenue */}
                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

                            {/* Recent Sales */}
                            <div className="xl:col-span-1 bg-white border border-[#E8E5DC] rounded-xl overflow-hidden">

                                <div className="p-5 border-b border-[#E8E5DC]">
                                    <h2 className="font-bold text-[#303B25]">
                                        Recent Sales
                                    </h2>
                                    <p className="text-xs text-[#929184] mt-1">
                                        Latest five transactions
                                    </p>
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left whitespace-nowrap">
                                        <thead className="bg-[#F0EDE5] text-[#89877F]">
                                            <tr>
                                                <th className="px-4 py-3">No.</th>
                                                <th className="px-4 py-3">Customer</th>
                                                <th className="px-4 py-3">Total</th>
                                                <th className="px-4 py-3">Status</th>
                                                <th className="px-4 py-3">Date</th>
                                            </tr>
                                        </thead>

                                        <tbody className="divide-y divide-[#E8E5DC] text-[#55594C]">
                                            {reportData.lastFiveSales?.length ? (
                                                reportData.lastFiveSales.map((item, idx) => (
                                                    <tr key={item._id || idx} className="hover:bg-[#FAF9F6]">
                                                        <td className="px-4 py-3">{idx + 1}</td>
                                                        <td className="px-4 py-3">{item.customer?.name || "-"}</td>
                                                        <td className="px-4 py-3">{formatCurrency(item.totalCost)}</td>
                                                        <td className="px-4 py-3">
                                                            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                                                                item.paymentStatus === "paid"
                                                                    ? "bg-[#E8EBDD] text-[#405735]"
                                                                    : item.paymentStatus === "due"
                                                                        ? "bg-[#F6E8E7] text-[#8E5557]"
                                                                        : "bg-[#F5EEDC] text-[#806B3D]"
                                                            }`}>
                                                                {item.paymentStatus || "-"}
                                                            </span>
                                                        </td>
                                                        <td className="px-4 py-3">
                                                            {item.createdAt ? formatDate(item.createdAt) : "-"}
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="5" className="px-4 py-8 text-center text-[#929184]">
                                                        No recent sales
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Revenue Chart */}
                            <div className="xl:col-span-2 bg-white border border-[#E8E5DC] rounded-xl p-4 sm:p-5 min-w-0 overflow-hidden">
                                <h2 className="font-bold text-[#303B25] mb-5">
                                    Revenue Overview
                                </h2>

                                <div className="w-full min-w-0">
                                    <RevenueChart />
                                </div>
                            </div>

                        </div>
                    </>
                )}

            </div>
        </div>
    );
}

export default Dashboard;
