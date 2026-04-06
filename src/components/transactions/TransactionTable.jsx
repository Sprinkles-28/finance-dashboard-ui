function TransactionTable({ data, isAdmin, setData, onEdit }) {
  const handleDelete = (id) => {
    setData((prev) => prev.filter((t) => t.id !== id));
  }
  return (
    <div className="card overflow-x-auto mt-4">
      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-500">
            <th>Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
            {isAdmin && <th>Actions</th>}
          </tr>
        </thead>

        <tbody>
          {data.map((t) => (
            <tr key={t.id} className="border-t">
              <td>{t.date}</td>
              <td>{t.category}</td>
              <td
                className={
                  t.type === "income"
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                ₹{t.amount}
              </td>
              <td>{t.type}</td>

              {isAdmin && (
                <td className="space-x-2">
                  <button className="text-blue-500"
                  onClick={()=>onEdit(t.id)}>Edit</button>
                  <button className="text-red-500"
                  onClick={()=>handleDelete(t.id)}>Delete</button>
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