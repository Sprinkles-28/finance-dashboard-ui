import { Menu, Sun, Moon, UserCircle, UserStar, User } from "lucide-react";
import { useLocation } from "react-router-dom";
import ThemeToggle from "../extras/theme_toggle";

function Navbar({ setIsOpen, darkMode, setDarkMode, isAdmin, setIsAdmin }) {
  const location = useLocation();
  const getTitle = () => {
    switch (location.pathname) {
      case "/":
        return "Dashboard";
      case "/transactions":
        return "Transactions";
      case "/insights":
        return "Insights";
      default:
        return "Dashboard";
    }
  };
  return (
    <div className="h-14 bg-white dark:bg-gray-900 px-4 flex justify-between items-center shadow-sm">
      
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          className="md:hidden p-1"
          onClick={() => setIsOpen(true)}
        >
          <Menu size={30}/>
        </button>

        <h1 className="font-semibold text-lg tracking-tight">{getTitle()}</h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
<select
          value={isAdmin ? "admin" : "viewer"}
          onChange={(e) =>
            setIsAdmin(e.target.value === "admin")
          }
          className="input text-sm"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        {/* 🏷 Role Badge (tiny flex but looks pro) */}
        <span className="text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-700">
          {isAdmin ? <UserStar size={20}/> : <User size={20}/> }
        </span>

        
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />


        <div className="w-8 h-8 bg-linear-to-r from-blue-500 to-purple-500 rounded-full"></div>
      </div>
    </div>
  );
}

export default Navbar;