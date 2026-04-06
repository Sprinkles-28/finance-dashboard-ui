import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import React from "react";


function Layout({ children, isAdmin, setIsAdmin }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
 const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved ==="dark" : true;
  });

  useEffect(() => {
    if(darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-950">
      
      {/* Sidebar */}
      <Sidebar 
      isOpen={isOpen} 
      setIsOpen={setIsOpen} 
      isCollapsed={isCollapsed} 
      setIsCollapsed={setIsCollapsed} 
 
      />

      {/* Main Area */}
      <div className="flex-1 flex flex-col">
        
        {/* Navbar */}
        <Navbar 
        setIsOpen={setIsOpen}
        darkMode={darkMode}
        setDarkMode={setDarkMode} 
          isAdmin={isAdmin}
          setIsAdmin={setIsAdmin}/>

        {/* Content */}
        <main className="p-4 overflow-y-auto flex-1">
          {children}
        </main>

      </div>
    </div>
  );
}

export default Layout;