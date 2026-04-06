import { AlertTriangle, BadgeIndianRupee, ChartColumnIncreasing, ChessQueen } from "lucide-react";
import { useNavigate } from "react-router-dom";

function InsightsBox({ data, income, expenses }) {

  const total_transactions = data.length;
 const navigate = useNavigate();
  const category_map = {};
  data.forEach((t) => {
    if (t.type === "expense") {
      category_map[t.category] =
        (category_map[t.category] || 0) + t.amount;
    }
  });

  const topCategory = Object.keys(category_map).length
    ? Object.keys(category_map).reduce(
        (a, b) => (category_map[a] > category_map[b] ? a : b)
      )
    : "N/A";

  const savings = income - expenses;
  const savingsRate = income
    ? ((savings / income) * 100).toFixed(1)
    : 0;

  return (
    <div className="card hover:scale-[1.02] min-h-80 flex flex-col p-4 transition-transform">
      
      {/* Title */}
      <h3 className="text-lg font-semibold">Insights </h3>
      <p className="text-sm text-gray-500 mb-4">
        (For the selected timeframe).
      </p>


      {/* Content */}
      <div className="flex flex-col gap-4 text-sm">

        {/* Top Category */}
        <div className="flex items-start gap-3">
          <BadgeIndianRupee size={25} className="mt-0.5 text-blue-500" />
          <p>
            You spent the most on{" "}
            <span className="font-semibold">{topCategory}</span>
          </p>
        </div>

        {/* Transactions */}
        <div className="flex items-start gap-3">
          <ChartColumnIncreasing size={25} className="mt-0.5 text-green-500" />
          <p>
            {total_transactions} transactions in this period
          </p>
        </div>

        {/* Savings */}
        <div className="flex items-start gap-3">
          <ChessQueen size={25} className="mt-0.5 text-purple-500" />
          <p>
            Savings rate:{" "}
            <span className="font-semibold">{savingsRate}%</span>
          </p>
        </div>

        {/* Warning */}
        {expenses > income && (
          <div className="flex items-start gap-3 text-amber-500">
            <AlertTriangle size={25} className="mt-0.5" />
            <p>Expenses exceeded income</p>
          </div>
        )}
      </div>

      {/* Button */}
      <button 
      onClick={() => navigate("/insights")}
      className="mt-auto pt-4 text-sm text-blue-500 hover:underline">
        View Details →
      </button>
    </div>
  );
}

export default InsightsBox;