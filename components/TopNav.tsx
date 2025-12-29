
import React from 'react';
import { HiOutlineSearch, HiOutlineSun, HiOutlineMoon, HiOutlineClock, HiOutlineBell, HiOutlineChevronRight } from 'react-icons/hi';
import { RiSidebarFoldLine } from 'react-icons/ri';

interface TopNavProps {
  activePage: string;
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const TopNav: React.FC<TopNavProps> = ({ activePage, toggleSidebar, isSidebarOpen, searchQuery, setSearchQuery, isDarkMode, toggleTheme }) => {
  return (
    <header className={`h-16 flex items-center justify-between px-8 border-b z-10 shrink-0 ${isDarkMode ? 'bg-[#1C1C1C] border-white/5' : 'bg-white border-slate-100'}`}>
      {/* Left: Breadcrumbs & Toggle */}
      <div className="flex items-center space-x-4">
        <RiSidebarFoldLine 
          className={`text-xl cursor-pointer transition-transform ${isDarkMode ? 'text-white/40 hover:text-white/80' : 'text-slate-400 hover:text-slate-600'} ${!isSidebarOpen ? 'rotate-180' : ''}`} 
          onClick={toggleSidebar}
        />
        <div className="flex items-center space-x-2 text-sm select-none">
          <span className={`${isDarkMode ? 'text-white/40' : 'text-slate-400'}`}>Dashboards</span>
          <HiOutlineChevronRight className={`${isDarkMode ? 'text-white/20' : 'text-slate-300'}`} />
          <span className={`font-medium truncate max-w-[150px] ${isDarkMode ? 'text-white/90' : 'text-slate-900'}`}>{activePage}</span>
        </div>
      </div>

      {/* Right: Search & Icons */}
      <div className="flex items-center space-x-6">
        <div className="relative group hidden sm:block">
          <HiOutlineSearch className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`} />
          <input 
            type="text" 
            placeholder="Search" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`pl-10 pr-4 py-1.5 border-none rounded-lg text-sm transition-all w-64 outline-none ${isDarkMode ? 'bg-white/5 text-white placeholder:text-white/20 focus:bg-white/10' : 'bg-slate-100 text-slate-900 focus:ring-2 focus:ring-blue-100 focus:bg-white'}`}
          />
          <div className={`absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded text-[10px] font-bold border pointer-events-none ${isDarkMode ? 'bg-white/5 text-white/40 border-white/10' : 'bg-white text-slate-400 border-slate-200'}`}>
            /
          </div>
        </div>

        <div className="flex items-center space-x-4 text-xl">
          <button onClick={toggleTheme} title="Toggle Theme" className={`p-1 rounded-md transition-colors ${isDarkMode ? 'text-white/40 hover:text-white/80 hover:bg-white/5' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
            {isDarkMode ? <HiOutlineSun /> : <HiOutlineMoon />}
          </button>
          <button title="Recent Activity" className={`p-1 rounded-md transition-colors ${isDarkMode ? 'text-white/40 hover:text-white/80 hover:bg-white/5' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
            <HiOutlineClock />
          </button>
          <button title="Notifications" className={`p-1 rounded-md transition-colors relative ${isDarkMode ? 'text-white/40 hover:text-white/80 hover:bg-white/5' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}>
            <HiOutlineBell />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-slate-900"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
