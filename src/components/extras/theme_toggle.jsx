import { Sun, Moon } from "lucide-react";

function ThemeToggle({darkMode, setDarkMode}){
   return(
    <button
    onClick={()=> setDarkMode(!darkMode)}
    className={`w-16 h-7 flex items-center rounded-full p-1 transition ${(darkMode ? "bg-gradient-to-r from-amber-300 from-50% to-gray-400 " : "bg-gradient-to-r from-gray-500 to-purple-400")}`}
   >
    <div className="relative w-16 h-7 flex item-center rounded-full p-1 bg-transparent transition">
        <span className="absolute left-1 text-s font-black">{<Sun color="black" size={20}/>}</span>
        <span className="absolute right-1 text-s">{<Moon size={20}/>}</span>
    <div className = {`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${darkMode ? "translate-x-7" : "translate-x-0"}`}></div>
    </div>
   </button>
   );
} 
export default ThemeToggle;