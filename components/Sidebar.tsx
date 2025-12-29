
import React from 'react';
import { HiOutlineViewGrid, HiOutlineShoppingBag, HiOutlineBriefcase, HiOutlineUserCircle, HiOutlineIdentification, HiOutlineBriefcase as HiBriefcase, HiOutlineBookOpen, HiOutlineGlobeAlt } from 'react-icons/hi';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  isDarkMode: boolean;
}

const SidebarItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick: () => void; isDarkMode: boolean }> = ({ icon, label, active, onClick, isDarkMode }) => (
  <div 
    onClick={onClick}
    className={`flex items-center space-x-3 px-4 py-2 cursor-pointer transition-all duration-200 rounded-lg group 
      ${active 
        ? (isDarkMode ? 'bg-white/10 text-white' : 'bg-black text-white shadow-lg shadow-black/10') 
        : (isDarkMode ? 'text-white/60 hover:bg-white/5 hover:text-white' : 'text-slate-600 hover:bg-slate-100')}`}
  >
    <span className={`text-xl ${active ? 'text-white' : (isDarkMode ? 'text-white/40 group-hover:text-white/60' : 'text-slate-400 group-hover:text-slate-600')}`}>{icon}</span>
    <span className="text-sm font-medium">{label}</span>
  </div>
);

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, isDarkMode }) => {
  return (
    <aside className="w-64 h-full flex flex-col p-4 shrink-0 overflow-y-auto">
      {/* Profile */}
      <div className="flex items-center space-x-3 mb-8 px-2 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setActivePage('User Profile')}>
        <img 
          src="https://picsum.photos/seed/user/40/40" 
          alt="ByeWind" 
          className={`w-8 h-8 rounded-full border ${isDarkMode ? 'border-white/10' : 'border-slate-100'}`}
        />
        <div className="flex flex-col">
          <span className={`text-xs font-semibold leading-none ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>ByeWind</span>
        </div>
      </div>

      {/* Favorites */}
      <div className="mb-6">
        <div className="px-4 mb-2 flex items-center justify-between">
          <span className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>Favorites</span>
          <span className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>Recently</span>
        </div>
        <div className="space-y-1">
          <div 
            onClick={() => setActivePage('Overview')}
            className={`flex items-center space-x-3 px-4 py-2 cursor-pointer rounded-lg transition-colors group ${activePage === 'Overview' ? (isDarkMode ? 'bg-white/5' : 'bg-slate-50') : ''}`}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${activePage === 'Overview' ? (isDarkMode ? 'bg-white' : 'bg-black') : (isDarkMode ? 'bg-white/20' : 'bg-slate-400')}`}></div>
            <span className={`text-sm ${activePage === 'Overview' ? (isDarkMode ? 'text-white font-medium' : 'text-slate-900 font-semibold') : (isDarkMode ? 'text-white/60' : 'text-slate-600')}`}>Overview</span>
          </div>
          <div 
            onClick={() => setActivePage('Projects')}
            className={`flex items-center space-x-3 px-4 py-2 cursor-pointer rounded-lg transition-colors group ${activePage === 'Projects' ? (isDarkMode ? 'bg-white/5' : 'bg-slate-50') : ''}`}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${activePage === 'Projects' ? (isDarkMode ? 'bg-white' : 'bg-black') : (isDarkMode ? 'bg-white/20' : 'bg-slate-400')}`}></div>
            <span className={`text-sm ${activePage === 'Projects' ? (isDarkMode ? 'text-white font-medium' : 'text-slate-900 font-semibold') : (isDarkMode ? 'text-white/60' : 'text-slate-600')}`}>Projects</span>
          </div>
        </div>
      </div>

      {/* Dashboards */}
      <div className="mb-6">
        <div className="px-4 mb-2">
          <span className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>Dashboards</span>
        </div>
        <div className="space-y-1">
          <SidebarItem 
            icon={<HiOutlineViewGrid />} label="Overview" active={activePage === 'Overview'} onClick={() => setActivePage('Overview')} isDarkMode={isDarkMode} 
          />
          <SidebarItem 
            icon={<HiOutlineShoppingBag />} label="eCommerce" active={activePage === 'eCommerce'} onClick={() => setActivePage('eCommerce')} isDarkMode={isDarkMode} 
          />
          <SidebarItem 
            icon={<HiOutlineBriefcase />} label="Projects" active={activePage === 'Projects'} onClick={() => setActivePage('Projects')} isDarkMode={isDarkMode} 
          />
        </div>
      </div>

      {/* Pages */}
      <div className="mb-6">
        <div className="px-4 mb-2">
          <span className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>Pages</span>
        </div>
        <div className="space-y-1">
          <SidebarItem 
            icon={<HiOutlineUserCircle />} label="User Profile" active={activePage === 'User Profile'} onClick={() => setActivePage('User Profile')} isDarkMode={isDarkMode} 
          />
          <div className="pl-12 space-y-1 mb-2">
            {['Overview', 'Projects', 'Campaigns', 'Documents', 'Followers'].map(sub => (
              <div 
                key={sub}
                onClick={() => setActivePage(`Profile ${sub}`)}
                className={`text-sm cursor-pointer py-1 transition-colors ${activePage === `Profile ${sub}` ? (isDarkMode ? 'text-white' : 'text-slate-900 font-bold') : (isDarkMode ? 'text-white/40 hover:text-white/60' : 'text-slate-500 hover:text-slate-800')}`}
              >
                {sub}
              </div>
            ))}
          </div>
          <SidebarItem icon={<HiOutlineIdentification />} label="Account" active={activePage === 'Account'} onClick={() => setActivePage('Account')} isDarkMode={isDarkMode} />
          <SidebarItem icon={<HiBriefcase />} label="Corporate" active={activePage === 'Corporate'} onClick={() => setActivePage('Corporate')} isDarkMode={isDarkMode} />
          <SidebarItem icon={<HiOutlineBookOpen />} label="Blog" active={activePage === 'Blog'} onClick={() => setActivePage('Blog')} isDarkMode={isDarkMode} />
          <SidebarItem icon={<HiOutlineGlobeAlt />} label="Social" active={activePage === 'Social'} onClick={() => setActivePage('Social')} isDarkMode={isDarkMode} />
        </div>
      </div>

      {/* Footer Logo */}
      <div className="mt-auto pt-6 px-4">
        <div className="flex items-center space-x-2 text-blue-500 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setActivePage('Overview')}>
          <div className={`w-6 h-6 rounded flex items-center justify-center ${isDarkMode ? 'bg-blue-500/10' : 'bg-blue-100'}`}>
            <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
          </div>
          <span className={`font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-blue-600'}`}>snowui</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
