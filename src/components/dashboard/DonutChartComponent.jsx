import { PieChart, Pie, ResponsiveContainer,Tooltip,} from "recharts";

function DonutChartComponent({ data }) {
  return (
    <div className="card min-h-80 flex flex-col ">
      <h3 className="text-lg font-semibold mb-4">
        Spending Breakdown
      </h3>

      <div className="flex flex-1 gap-4 md:flex-row flex-col items-center justify-center">

        {/* Donut Chart */}
        <div className="w-full md:w-1/2 h-48 md:h-64">
          <ResponsiveContainer width="100%" height="90%">
            <PieChart>
              <Pie
                data={data}
                dataKey="amount"
                paddingAngle={3}
                innerRadius={55}
                outerRadius={90}
              />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Category List */}
        <div className="w-full md:w-1/2 flex flex-col justify-center gap-2 mt-4 md:mt-0">
          {data.map((item, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.fill }}
                ></span>
                {item.name}
              </span>

              <span className="text-gray-500">
                {item.percentage}%
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default DonutChartComponent;