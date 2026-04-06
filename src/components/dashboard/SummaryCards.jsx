import { CircleAlertIcon } from "lucide-react";

function SummaryCards({ title, amount, bgGradient}){
    const isNegative = amount < 0;
    return(
        <div className={`card relative overflow-hidden hover:scale-[1.02] transition-transform`}>
  
  {/* Subtle gradient glow */}
  <div className={`absolute inset-0 opacity-40 ${bgGradient} pointer-events-none`}></div>

  <div className="relative z-10 flex flex-col gap-2 hover:scale-[1.02] transition-transform">
            <p className="text-sm text-semibold text-gray-800 dark:text-gray-200">
                {title}
            </p>
            <div className="flex items-center justify-between">
            <h2 className={`text-2xl font-bold text-gray-800 dark:text-gray-100`}>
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
        </div>
    )
}
export default SummaryCards;