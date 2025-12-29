
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import RightPanel from './components/RightPanel';
import Dashboard from './components/Dashboard';
import Ecommerce from './components/pages/Ecommerce';
import Projects from './components/pages/Projects';
import UserProfile from './components/pages/UserProfile';
import Account from './components/pages/Account';
import SearchResults from './components/pages/SearchResults';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('Overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to Dark Mode

  // Update body background when theme changes
  useEffect(() => {
    document.body.style.backgroundColor = isDarkMode ? '#1C1C1C' : '#F7F9FB';
    document.body.className = isDarkMode ? 'text-slate-100' : 'text-slate-900';
  }, [isDarkMode]);

  const renderContent = () => {
    if (searchQuery.trim().length > 0) {
      return <SearchResults query={searchQuery} onNavigate={(page) => {
        setActivePage(page);
        setSearchQuery('');
      }} isDarkMode={isDarkMode} />;
    }

    const pageProps = { isDarkMode };

    switch (activePage) {
      case 'Overview':
        return <Dashboard {...pageProps} />;
      case 'eCommerce':
        return <Ecommerce {...pageProps} />;
      case 'Projects':
        return <Projects {...pageProps} />;
      case 'User Profile':
        return <UserProfile {...pageProps} />;
      case 'Account':
        return <Account {...pageProps} />;
      default:
        return (
          <div className="p-8 flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
            <div className={`w-16 h-16 ${isDarkMode ? 'bg-white/5' : 'bg-slate-100'} rounded-2xl flex items-center justify-center text-3xl`}>🚀</div>
            <h1 className={`text-2xl font-bold ${isDarkMode ? 'text-white/90' : 'text-slate-800'}`}>{activePage}</h1>
            <p>The {activePage} module is currently being optimized.</p>
          </div>
        );
    }
  };

  return (
    <div className={`flex h-screen w-full transition-all duration-300 ${isDarkMode ? 'bg-[#1C1C1C] text-white/90' : 'bg-[#F7F9FB] text-slate-900'}`}>
      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'w-64' : 'w-0'} overflow-hidden transition-all duration-300 border-r ${isDarkMode ? 'border-white/5 bg-[#1C1C1C]' : 'border-slate-100 bg-white'}`}>
        <Sidebar activePage={activePage} setActivePage={(page) => {
          setActivePage(page);
          setSearchQuery('');
        }} isDarkMode={isDarkMode} />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav 
          activePage={searchQuery ? 'Search Results' : activePage} 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          isSidebarOpen={isSidebarOpen}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          isDarkMode={isDarkMode}
          toggleTheme={() => setIsDarkMode(!isDarkMode)}
        />
        
        <main className="flex-1 overflow-y-auto">
          <div className="flex min-h-full">
            <div className="flex-1 min-w-0">
               {renderContent()}
            </div>
            <RightPanel isDarkMode={isDarkMode} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
