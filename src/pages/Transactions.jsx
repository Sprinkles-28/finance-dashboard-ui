import Layout from "../components/layout/Layout";
import { useState } from "react";
import FilterBar from "../components/transactions/FilterBar";
import TransactionTable from "../components/transactions/TransactionTable";
import { filter_sort_search } from "../utils/finance_utils";
import { transactions } from "../mock_data/mock_transactions";
import { capitalize } from "../utils/finance_utils";
function Transactions( {isAdmin}) {
  const [filters,setFilters] = useState({
    search:"",
    type:"all",
    category:"all",
    sortBy:"latest"
  });
 const [data, setData] = useState(transactions);
  const filteredData = filter_sort_search({
    transactions:data,
    ...filters
  });
  const handleAdd = () => {
  const category = prompt("Enter category:");
  const amount = Number(prompt("Enter amount:"));
  const type = prompt("Enter type (income/expense):");
  
  if (!category || !amount || !type) return;
  
  const newTransaction = {
    id: Date.now(),
    date: new Date().toISOString().split("T")[0],
    category: capitalize(category),
    amount,
    type,
  };

  setData((prev) => [newTransaction, ...prev]);
};

const handleEdit = (id) => {
  const transaction = data.find((t) => t.id === id);

  if (!transaction) return;

  const category = prompt("Edit category:", transaction.category);
  const amount = Number(prompt("Edit amount:", transaction.amount));
  const type = prompt("Edit type (income/expense):", transaction.type).toLowerCase();

  if (!category || !amount || !type) return;

  setData((prev) =>
    prev.map((t) =>
      t.id === id
        ? { ...t, category: capitalize(category), amount, type }
        : t
    )
  );
};

  return (
    
      <div>
      <FilterBar
        filters={filters}
        setFilters={setFilters}
        isAdmin={isAdmin}
        onAdd={handleAdd}
      />

      <TransactionTable
        data={filteredData}
        isAdmin={isAdmin}
        setData={setData}
        onEdit={handleEdit}
        
      />
    </div>
    
  );
}

export default Transactions;