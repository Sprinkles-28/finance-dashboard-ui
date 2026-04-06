// Dashboard utility : Summary cards calculations
export const calculate_summaries = (transactions) => {
    const mock_income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

    const mock_expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

    const mock_balance = mock_income - mock_expenses;
    return { mock_income, mock_expenses, mock_balance };
};

//Dashboard utility : Filter transactions based on time range
export const filter_summaries_range = (transactions, range) => {
    const now = new Date();

    return transactions.filter((t) => {
        const t_date = new Date(t.date);
        if(range === "thisMonth"){
            return (
                t_date.getMonth() === now.getMonth() &&
                t_date.getFullYear() === now.getFullYear()
            );
        }
        if (range === "previousMonth"){
            const prev = new Date();
            prev.setMonth(now.getMonth() - 1);
            return (
                t_date.getMonth() === prev.getMonth() &&
                t_date.getFullYear() === prev.getFullYear()
            );
        }
        if (range === "thisYear"){
            return t_date.getFullYear() === now.getFullYear();
        }
        
        return true; // for "all"
    }   
);
};

//Dashboard utility : Getting data for line chart
export const getChartData = (transactions, range) => {
  const map = {};

  transactions.forEach((t) => {
    const date = new Date(t.date);

    let key;

    if (range === "thisMonth" || range === "previousMonth") {
      // Group by DAY
      key = date.getDate(); // 1, 2, 3...
    } else {
      // Group by MONTH
      key = `${date.getFullYear()}-${date.getMonth() + 1}`;
    }

    if (!map[key]) {
      map[key] = { label: key, income: 0, expenses: 0 };
    }

    if (t.type === "income") {
      map[key].income += t.amount;
    } else {
      map[key].expenses += t.amount;
    }
  });

  return Object.values(map);
};

//Dashboard utility : Geting data for category breakdown in Donut chart
const COLORS = ["#8b5cf6", "#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#ec4899", "#14b8a6", "#f97316"];

export const getCategoryData = (transactions) => {
    const category_map = {};
    let total = 0;
    transactions.forEach((t) => {
        if (t.type === "expense") {
            total += t.amount;
            if (!category_map[t.category]) {
                category_map[t.category] = 0;
            }
            category_map[t.category] += t.amount;
        }
    });
    return Object.entries(category_map).map(([category, amount], index) => ({
        name: category,
        amount,
        percentage: ((amount / total) * 100).toFixed(2),
        fill: COLORS[index % COLORS.length],
    }));
}

//Dashboard utility : Sorting data for recent transactions list
export const getRecent = (transactions, limit = 4) => {
    return [...transactions]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, limit);
};

//Dashboard utility : Getting top spent category
export const getTopCategory = (transactions) => {
 const map = {};
 transactions.forEach((t) => {
    if (t.type === "expense") {
        map[t.category] = (map[t.category] || 0) + t.amount;
    }
    });

    let top = null;
    let max = 0;
    for (let cat in map) {
        if (map[cat] > max) {
            max = map[cat];
            top = cat;
        }
    }
    return {category:top, amount:max};
};

//Dashboard utility : Getting savings rate
export const getTransactionStats = (transactions, mock_income, mock_expenses) => {
  const totalTransactions = transactions.length;

  const savings = mock_income - mock_expenses;
  const savingsRate = mock_income ? ((savings / mock_income) * 100).toFixed(1) : 0;

  return {
    totalTransactions,
    savings,
    savingsRate,
  };
};

//Transactions utility : Filter , Sort and Search transactions
export const filter_sort_search = ({
    transactions,
    search = "",
    type = "all",
    category = "all",
    sortBy = "latest",
}) => {
    let filtered = [...transactions];

    if (search) {
        filtered = filtered.filter((t) =>
            t.category.toLowerCase().includes(search.toLowerCase()) ||
            t.amount.toString().includes(search) ||
            t.date.includes(search)|| t.type.includes(search)
        );
    }

    if (type !== "all") {
        filtered = filtered.filter((t) => t.type === type);
    }

    if (category !== "all") {
        filtered = filtered.filter((t) => t.category === category);
    }

    if (sortBy === "latest") {
        filtered = filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === "oldest") {
        filtered = filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === "amount_high") {
        filtered = filtered.sort((a, b) => b.amount - a.amount);
    } else if (sortBy === "amount_low") {
        filtered = filtered.sort((a, b) => a.amount - b.amount);
    }
    return filtered;
}

export const getMonthlyComparison = (transactions) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const prevMonth = currentMonth - 1;

  let current = 0;
  let previous = 0;

  transactions.forEach((t) => {
    const date = new Date(t.date);
    if (t.type === "expense") {
      if (date.getMonth() === currentMonth) current += t.amount;
      if (date.getMonth() === prevMonth) previous += t.amount;
    }
  });

  const change = previous
    ? (((current - previous) / previous) * 100).toFixed(1)
    : 0;

  return { current, previous, change };
};

export const capitalize = (str) => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const getCategoryComparison = (transactions) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const prevMonth = currentMonth - 1;

  const map = {};

  transactions.forEach((t) => {
    const date = new Date(t.date);

    if (t.type === "expense") {
      const cat = t.category;

      if (!map[cat]) {
        map[cat] = { category: cat, current: 0, previous: 0 };
      }

      if (date.getMonth() === currentMonth) {
        map[cat].current += t.amount;
      }

      if (date.getMonth() === prevMonth) {
        map[cat].previous += t.amount;
      }
    }
  });

  return Object.values(map);
};