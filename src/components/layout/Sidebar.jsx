import { NavLink } from "react-router-dom";
import { LayoutDashboard, Receipt, BarChart3, X } from "lucide-react";
import { useRef, useEffect,useState } from "react";

function Sidebar({ isOpen, setIsOpen, isCollapsed, setIsCollapsed }) {
 const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1030);
      setIsDesktop(width >= 1030);
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const sidebarRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isTablet && sidebarRef.current && !sidebarRef.current.contains(e.target)) {
        setIsCollapsed(true);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isTablet, setIsCollapsed]);

  const links = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={25} /> },
    { name: "Transactions", path: "/transactions", icon: <Receipt size={25} /> },
    { name: "Insights", path: "/insights", icon: <BarChart3 size={25} /> },
  ];

  const linkBase = "flex items-center gap-3 p-3 rounded-lg transition";
  const linkActive = "bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold shadow-md ";
  const linkInactive = "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700";

  const showText = (isOpen && isMobile) || isMobile|| (isTablet && !isCollapsed) || isDesktop;
  const showIcons = isOpen || isMobile || isTablet || isDesktop;
  return (
    <>
      {/* Mobile and Tablet Overlay */}
      {((isOpen && isMobile) || (isTablet && !isCollapsed)) && (
  <div
    className="fixed inset-0 bg-black/20 z-40 md:hidden"
    onClick={() => {
      if (isMobile) setIsOpen(false);
      if (isTablet) setIsCollapsed(true);
    }}
  />
)}
      
      {/* Sidebar */}
      <div
        ref={sidebarRef}
        onClick={() => {
          if (isTablet && isCollapsed) {
            setIsCollapsed(false);
          }
        }}
        className={`
          fixed z-50 top-0 left-0 h-full bg-white dark:bg-gray-900 shadow transform transition-all duration-300 p-4
          
          ${isTablet ? (isCollapsed ? "w-20" : "w-64") : "w-64"} 
          ${isTablet ? (isCollapsed ? "md:relative" : "md:absolute-x-0 "): " md:relative"}
          ${isMobile ? (isOpen ? "translate-x-0" : "-translate-x-full") : "translate-x-0"}
        `}
      >
        <div className="flex justify-between items-center mb-6 ">
          <h2 className="text-2xl font-bold p-2">
            {isCollapsed && isTablet ? "💰" : "Logo"}
          </h2>
          {isMobile && (
            <button onClick={() => setIsOpen(false)}>
              <X />
            </button>
          )}
        </div>

        {/* Links */}
        <nav className="mt-4 space-y-2 transition-all duration-300 ">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `${linkBase} ${isActive ? linkActive : linkInactive}`
              }
              onClick={() => {
                if (isMobile) setIsOpen(false);
              }}
            >
              {showIcons && (
                <span className="shrink-0">
                  {link.icon}
                </span>
              )}
              {showText && <span>{link.name}</span>}
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
}

export default Sidebar;


