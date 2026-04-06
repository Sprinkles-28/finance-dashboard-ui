import { useNavigate } from "react-router-dom";
function RecentTransactions({data}) {
    const navigate = useNavigate();
    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };

    return (
        <div className="card hover:scale-[1.02] min-h-70 flex flex-col transition-transform ">
            
            <h3 className="text-lg font-semibold mb-2">Recent Transactions</h3>

            <div className="flex flex-col gap-2">
                {data.map((t) => (
                    <div key={t.id} className="flex items-center justify-between p-2  rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                        <div className="flex items-center gap-4">
                 <div className="flex flex-col">
                    <span className="font-medium">
                        {t.category}</span>  
                    <span className="hidden lg:block text-xs text-gray-500">{formatDate(t.date)}</span>        
              </div>
              <span className="lg:hidden text-xs text-gray-500">{formatDate(t.date)}</span> 
              </div>
             <span className={`font-semibold ${t.type === "income" ? "text-green-500" : "text-red-500"}`}>
                {t.type === "income" ? "+" : "-"}₹{t.amount.toFixed(2)}
                </span>
            </div>
            
                ))}
            </div>
            <button
          onClick={() => navigate("/transactions")}
          className="text-sm text-blue-500 hover:underline">
          View Details →
         </button>
        </div>
        
    
    );
}   

export default RecentTransactions;