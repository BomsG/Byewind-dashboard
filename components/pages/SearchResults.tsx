
import React from 'react';
import { HiOutlineSearch, HiOutlineCursorClick } from 'react-icons/hi';

interface SearchResultsProps {
  query: string;
  onNavigate: (page: string) => void;
  isDarkMode: boolean;
}

const SearchResults: React.FC<SearchResultsProps> = ({ query, onNavigate, isDarkMode }) => {
  // Mock indexed data
  const database = [
    { type: 'Page', title: 'Overview', category: 'Dashboard' },
    { type: 'Page', title: 'eCommerce', category: 'Dashboard' },
    { type: 'Page', title: 'Projects', category: 'Dashboard' },
    { type: 'Page', title: 'User Profile', category: 'Pages' },
    { type: 'Page', title: 'Account', category: 'Pages' },
    { type: 'Contact', title: 'Natali Craig', category: 'Users' },
    { type: 'Contact', title: 'Drew Cano', category: 'Users' },
    { type: 'Order', title: '#ORD-7712', category: 'Ecommerce' },
    { type: 'Project', title: 'Marketing Website', category: 'Development' },
  ];

  const results = database.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) || 
    item.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-8 space-y-8 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-2xl text-blue-600 ${isDarkMode ? 'bg-blue-900/30' : 'bg-blue-100'}`}>
          <HiOutlineSearch className="text-2xl" />
        </div>
        <div>
          <h1 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Search Results</h1>
          <p className={`text-sm font-medium ${isDarkMode ? 'text-white/40' : 'text-slate-400'}`}>Found {results.length} items for "{query}"</p>
        </div>
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.map((item, i) => (
            <div 
              key={i} 
              onClick={() => {
                if (item.type === 'Page') onNavigate(item.title);
              }}
              className={`p-5 rounded-3xl border transition-all cursor-pointer group flex items-center justify-between ${isDarkMode ? 'bg-white/5 border-white/5 hover:border-blue-500/50 hover:bg-white/10' : 'bg-white border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200'}`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isDarkMode ? 'bg-white/5 text-white/20 group-hover:bg-blue-900/30 group-hover:text-blue-400' : 'bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500'}`}>
                  <HiOutlineCursorClick />
                </div>
                <div>
                  <p className={`text-xs font-bold uppercase tracking-tighter ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>{item.type} • {item.category}</p>
                  <p className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{item.title}</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity uppercase">Select</span>
            </div>
          ))}
        </div>
      ) : (
        <div className={`flex flex-col items-center justify-center py-20 rounded-3xl border-2 border-dashed ${isDarkMode ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
          <p className={`text-lg font-bold ${isDarkMode ? 'text-white/20' : 'text-slate-400'}`}>No results found.</p>
          <p className={`text-sm ${isDarkMode ? 'text-white/10' : 'text-slate-300'}`}>Try searching for "Overview", "Projects", or "Natali".</p>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
