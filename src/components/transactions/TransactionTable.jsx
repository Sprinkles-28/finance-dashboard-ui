function TransactionTable({ data, isAdmin, setData, onEdit }) {
  const handleDelete = (id) => {
    setData((prev) => prev.filter((t) => t.id !== id));
  }
  return (
    <div className="card mt-4 overflow-hidden border border-gray-200/50 dark:border-gray-700/50">
  <table className="w-full border-separate border-spacing-y-2">
    
    {/* HEADER */}
    <thead>
      <tr className="text-gray-500 text-xs uppercase tracking-wider">
        <th className="px-4 py-2 text-left">Date</th>
        <th className="px-4 py-2 text-left">Category</th>
        <th className="px-4 py-2 text-left">Amount</th>
        <th className="px-4 py-2 text-left">Type</th>
        {isAdmin && <th className="px-4 py-2 text-left">Actions</th>}
      </tr>
    </thead>

    {/* BODY */}
    <tbody>
      {data.map((t) => (
        <tr
          key={t.id}
          className="bg-white dark:bg-gray-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-gray-800 dark:hover:to-gray-800 transition shadow-sm hover:shadow-md ">
          {/* FIRST CELL */}
          <td className="px-4 py-3 rounded-l-xl">
            {t.date}
          </td>

          <td className="px-4 py-3">
            {t.category}
          </td>

          <td
            className={`px-4 py-3 font-medium ${
              t.type === "income"
                ? "text-green-500"
                : "text-red-500"
            }`}
          >
            ₹{t.amount}
          </td>

          <td className="px-4 py-3 capitalize">
            {t.type}
          </td>

          {/* LAST CELL */}
          {isAdmin && (
            <td className="px-4 py-3 rounded-r-xl space-x-3">
              <button
                className="text-blue-500 hover:underline"
                onClick={() => onEdit(t.id)}
              >
                Edit
              </button>

              <button
                className="text-red-500 hover:underline"
                onClick={() => handleDelete(t.id)}
              >
                Delete
              </button>
            </td>
          )}
        </tr>
      ))}
    </tbody>
  </table>
</div>
  );
}
export default TransactionTable;