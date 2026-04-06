import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function CategoryComparisonChart({ data }) {
  return (
    <div className="card h-80">
      <h3 className="text-lg font-semibold mb-4">
        Category Comparison (Last Month vs Current Month)
      </h3>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />

          <XAxis dataKey="category" />
          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="current"
            stroke="#3b82f6"
            strokeWidth={3}
            name="This Month"
          />

          <Line
            type="monotone"
            dataKey="previous"
            stroke="#a855f7"
            strokeWidth={3}
            name="Last Month"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CategoryComparisonChart;