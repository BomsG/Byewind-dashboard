
import React from 'react';

// Define props interface
interface AccountProps {
  isDarkMode: boolean;
}

const Account: React.FC<AccountProps> = ({ isDarkMode }) => (
  <div className="p-8 space-y-8 animate-in fade-in duration-500">
    <h1 className={`text-sm font-bold uppercase tracking-widest ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Account Settings</h1>

    <div className={`max-w-2xl rounded-3xl p-8 border space-y-8 ${isDarkMode ? 'bg-white/5 border-white/5 shadow-sm' : 'bg-white border-slate-100 shadow-sm'}`}>
      <section className="space-y-6">
        <h3 className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>Personal Information</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className={`text-[10px] font-bold uppercase px-1 ${isDarkMode ? 'text-white/40' : 'text-slate-500'}`}>First Name</label>
            <input type="text" className={`w-full px-4 py-2 border-none rounded-xl text-sm outline-none focus:ring-2 ${isDarkMode ? 'bg-white/5 text-white focus:ring-blue-900/50' : 'bg-slate-50 text-slate-900 focus:ring-blue-100'}`} defaultValue="Bye" />
          </div>
          <div className="space-y-2">
            <label className={`text-[10px] font-bold uppercase px-1 ${isDarkMode ? 'text-white/40' : 'text-slate-500'}`}>Last Name</label>
            <input type="text" className={`w-full px-4 py-2 border-none rounded-xl text-sm outline-none focus:ring-2 ${isDarkMode ? 'bg-white/5 text-white focus:ring-blue-900/50' : 'bg-slate-50 text-slate-900 focus:ring-blue-100'}`} defaultValue="Wind" />
          </div>
        </div>
        <div className="space-y-2">
          <label className={`text-[10px] font-bold uppercase px-1 ${isDarkMode ? 'text-white/40' : 'text-slate-500'}`}>Email Address</label>
          <input type="email" className={`w-full px-4 py-2 border-none rounded-xl text-sm outline-none focus:ring-2 ${isDarkMode ? 'bg-white/5 text-white focus:ring-blue-900/50' : 'bg-slate-50 text-slate-900 focus:ring-blue-100'}`} defaultValue="bye@snowui.com" />
        </div>
      </section>

      <section className={`space-y-6 pt-8 border-t ${isDarkMode ? 'border-white/5' : 'border-slate-50'}`}>
        <h3 className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>Security</h3>
        <div className={`flex items-center justify-between p-4 rounded-2xl ${isDarkMode ? 'bg-white/5' : 'bg-slate-50'}`}>
          <div>
            <p className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Two-Factor Authentication</p>
            <p className={`text-[10px] font-medium ${isDarkMode ? 'text-white/40' : 'text-slate-500'}`}>Add an extra layer of security to your account.</p>
          </div>
          <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer">
            <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      <div className="flex justify-end space-x-4 pt-4">
        <button className={`px-6 py-2 text-xs font-bold transition-colors ${isDarkMode ? 'text-white/40 hover:text-white' : 'text-slate-500 hover:text-slate-800'}`}>Cancel</button>
        <button className={`px-6 py-2 text-xs font-bold rounded-xl shadow-lg transition-all ${isDarkMode ? 'bg-white text-black hover:opacity-80' : 'bg-black text-white shadow-black/10 hover:opacity-80'}`}>Save Changes</button>
      </div>
    </div>
  </div>
);

export default Account;
