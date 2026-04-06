import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function LineChartComponent({ data }) {
  return (
    <div className="card lg:h-full h-80 ">
      <h3 className="text-lg font-semibold mb-4">
        Financial Trend
      </h3>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data}>
          
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2}/>

          <XAxis dataKey="label" />
          <YAxis />

          <Tooltip  contentStyle={{ borderRadius: "10px" }} />

          <Line 
            type="monotone"
            dataKey="income"
            stroke="#22c55e"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            dataKey="expenses"
            stroke="#ef4444"
            strokeWidth={3}
          />

        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default LineChartComponent;