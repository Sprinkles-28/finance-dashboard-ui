import Layout from "../components/layout/Layout";
import { useState } from "react";
import SummaryCards from "../components/dashboard/SummaryCards";
import { transactions } from "../mock_data/mock_transactions";
import { calculate_summaries, filter_summaries_range } from "../utils/finance_utils";
import LineChartComponent from "../components/dashboard/LineChartComponent";
import { getChartData } from "../utils/finance_utils";
import DonutChartComponent from "../components/dashboard/DonutChartComponent";
import { getCategoryData   } from "../utils/finance_utils";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import { getRecent } from "../utils/finance_utils";
import InsightsBox from "../components/dashboard/InsightsCard";

function Dashboard() {
  const[timefilter, setTimefilter] = useState("thisMonth");
  const filtered_data = filter_summaries_range(transactions, timefilter);
  const { mock_income, mock_expenses, mock_balance } = calculate_summaries(filtered_data);
  const category_data = getCategoryData(filtered_data);
  const recent_transactions = getRecent(transactions);

  return (
    
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Overview</h2>
          <select 
          value={timefilter}
          onChange={(e) => setTimefilter(e.target.value)}
          className="input w-40 cursor-pointer hover:shadow-md" >
            <option value="thisMonth">This Month</option>
            <option value="previousMonth">Previous Month</option>
            <option value="thisYear">This Year</option>
            <option value="all">All Time</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4">
          <SummaryCards title="Total Balance" amount={mock_balance} bgGradient="bg-gradient-to-r from-blue-500 to-pink-500" />
          <SummaryCards title="Total Income" amount={mock_income} bgGradient="bg-gradient-to-r from-green-500 to-emerald-500" />
          <SummaryCards title="Total Expenses" amount={mock_expenses} bgGradient="bg-gradient-to-r from-red-500 to-pink-500" />
        </div>

        <div className="flex flex-col lg:flex-row gap-4">
          <div className="lg:w-full">
          <LineChartComponent data={getChartData(filtered_data, timefilter)} />
          </div>
          <div className="lg:w-1/3">
          <RecentTransactions data={recent_transactions} />
          </div>
        </div>
         <div className="flex flex-col lg:flex-row gap-4">
          <div className="lg:w-full">
        <DonutChartComponent data={category_data} />
        </div>
        <div className="lg:w-1/3">
        <InsightsBox data={filtered_data} income={mock_income} expenses={mock_expenses} />
        </div>
        </div>
         
        
        
      </div>
   
  );
}

export default Dashboard;