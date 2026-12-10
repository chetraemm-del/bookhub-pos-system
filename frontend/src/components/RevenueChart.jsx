import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { use30DaysAgoReport } from "../hooks/use30DaysAgoReport";
import { formatDate } from "../util/formatDate";
import { formatCurrency } from "../util/formatCurrency";
function RevenueChart() {

  const { data, isLoading } = use30DaysAgoReport();
  const sales = data?.map(item => {
        const date = formatDate(item.createdAt, 'DD/MMM')
        return{
            ...item,
            createdAt: date
        }
  });

  return (
    <div className="w-full min-w-0">
      <h3 className="mb-3 text-center text-sm font-medium text-[#89877F]">Sales over the last 30 days</h3>
      {isLoading ? (
        <div className="flex h-[300px] items-center justify-center sm:h-[340px]">
          <span className="loading loading-spinner loading-md text-[#303D27]" />
        </div>
      ) : sales?.length ? (
        <div className="h-[300px] w-full sm:h-[340px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={sales}
              margin={{
                top: 8,
                right: 16,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid stroke="#E9E5DC" strokeDasharray="4 5" vertical={false} />
              <XAxis
                dataKey="createdAt"
                tick={{ fill: "#89877F", fontSize: 11 }}
                axisLine={{ stroke: "#E9E5DC" }}
                tickLine={false}
                minTickGap={24}
              />
              <YAxis
                tick={{ fill: "#89877F", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={48}
                tickFormatter={formatCurrency}
              />
              <Tooltip
                formatter={(value) => formatCurrency(value)}
                contentStyle={{
                  border: "1px solid #E9E5DC",
                  borderRadius: "12px",
                  boxShadow: "0 8px 24px rgb(48 61 39 / 10%)",
                  fontSize: "12px",
                }}
                labelStyle={{ color: "#89877F", marginBottom: "4px" }}
                itemStyle={{ color: "#303D27", fontWeight: 600 }}
                cursor={{ stroke: "#91A582", strokeDasharray: "4 4" }}
              />
              <Legend
                verticalAlign="top"
                height={32}
                wrapperStyle={{ fontSize: "12px", color: "#89877F" }}
              />
              <Line
                type="monotone"
                dataKey="totalCost"
                name="Revenue (៛)"
                stroke="#303D27"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: "#303D27", stroke: "#FFFFFF", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex h-[300px] items-center justify-center text-sm text-[#89877F] sm:h-[340px]">
          No sales data available yet.
        </div>
      )}
    </div>
  );
}

export default RevenueChart;
