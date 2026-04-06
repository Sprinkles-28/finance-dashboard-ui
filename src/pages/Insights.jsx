
import Layout from "../components/layout/Layout";
import { transactions } from "../mock_data/mock_transactions";
import { getTopCategory, calculate_summaries,getTransactionStats,getMonthlyComparison } from "../utils/finance_utils";
import { getCategoryComparison } from "../utils/finance_utils";
import CategoryComparisonChart from "../components/insights/InsightBox";
function Insights() {
  const category_comp = getCategoryComparison(transactions);
 const comparison = getMonthlyComparison(transactions);
  const { mock_income, mock_expenses } = calculate_summaries(transactions);
  const top_category = getTopCategory(transactions);
  const stats = getTransactionStats(transactions, mock_income, mock_expenses);

  return (
    
       <div className="space-y-4">
      
      {/* Stat Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card bg-gradient-to-br from-yellow-500/40 to-red-500/50">
          <h3>Top Category</h3>
          <p className="text-xl font-bold">
            {top_category.category || "N/A"}
          </p>
        </div>

        <div className="card bg-gradient-to-br from-purple-600/30 to-pink-500/50">
          <h3>Total Transactions</h3>
          <p className="text-xl font-bold">
            {stats.totalTransactions}
          </p>
        </div>

        <div className="card bg-gradient-to-br from-green-600/30 to-blue-500/50">
          <h3>Savings Rate</h3>
          <p className="text-xl font-bold">
            {stats.savingsRate}%
          </p>
        </div>
      </div>

      {/* Insight Box */}
      <div className="card">
        <h3 className="font-semibold mb-2">Insights</h3>

        <p>
          You spend the most on{" "}
          <span className="font-bold">
            {top_category.category || "N/A"}
          </span>.
        </p>

        <p>
          Your savings rate is{" "}
          <span className="font-bold">
            {stats.savingsRate}%
          </span>.
        </p>

        <p>
          You have made{" "}
          <span className="font-bold">
            {stats.totalTransactions}
          </span>{" "}
          transactions so far.
        </p>

        <p>
  Expenses changed by <b>{comparison.change}%</b> compared to last month.
</p>
      </div>

      <CategoryComparisonChart data={category_comp} />
    </div>
    
  );
}

export default Insights;