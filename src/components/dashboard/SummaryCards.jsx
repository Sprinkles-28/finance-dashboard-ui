import { CircleAlertIcon } from "lucide-react";

function SummaryCards({ title, amount, color}){
    const isNegative = amount < 0;
    return(
        <div className="card flex flex-col gap-2 hover:scale-[1.02] transition-transform">
            <p className="text-sm text-gray-500 dark:text-gray-400">
                {title}
            </p>
            <div className="flex flex-row gap-6">
            <h2 className={`text-2xl font-bold ${color}`}>
                ₹{amount.toLocaleString()}
            </h2>

            {title === "Total Balance" && isNegative && (
                <div className="flex items-center gap-2 text-[0.80rem] dark:text-amber-500">
                    <span><CircleAlertIcon size={16} color="orange" /></span>
                    <span> Your Expenses exceeded your Income </span>

                </div>
            )}
        </div>
        </div>
    )
}
export default SummaryCards;