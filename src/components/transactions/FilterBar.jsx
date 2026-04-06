function FilterBar({ onAdd, filters, setFilters, isAdmin }) {
  return (
    <div className="card flex flex-wrap gap-3 items-center justify-between shadow-md backdrop-blur-md">
      
      <input
        type="text"
        placeholder="Search category..."
        className="input"
        value={filters.search}
        onChange={(e) =>
          setFilters({ ...filters, search: e.target.value })
        }
      />

      <select 
        className="input rounded-lg "
        value={filters.type}
        onChange={(e) =>
          setFilters({ ...filters, type: e.target.value })
        }
      >
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>


      <select
        className="input"
        onChange={(e) =>
          setFilters({ ...filters, sortBy: e.target.value })
        }
      >
        <option value="latest">Latest</option>
        <option value="oldest">Oldest</option>
        <option value="amount_high">High Amount</option>
        <option value="amount_low">Low Amount</option>
      </select>

      {/* Admin Button */}
      {isAdmin && (
        <button className="btn" onClick={onAdd}>+ Add</button>
      )}
    </div>
  );
}

export default FilterBar;