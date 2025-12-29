
import React from 'react';

// Define props interface
interface UserProfileProps {
  isDarkMode: boolean;
}

const UserProfile: React.FC<UserProfileProps> = ({ isDarkMode }) => (
  <div className="p-8 space-y-8 animate-in slide-in-from-bottom-4 duration-500">
    <div className="relative">
      <div className="h-48 w-full bg-gradient-to-r from-blue-400 to-indigo-500 rounded-3xl overflow-hidden relative shadow-lg">
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>
      <div className="absolute -bottom-12 left-8 flex items-end space-x-6">
        <img 
          src="https://picsum.photos/seed/user/120/120" 
          alt="Profile" 
          className={`w-24 h-24 rounded-3xl border-4 shadow-xl ${isDarkMode ? 'border-zinc-900' : 'border-white'}`}
        />
        <div className="mb-2">
          <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>ByeWind</h2>
          <p className={`text-sm font-medium ${isDarkMode ? 'text-white/60' : 'text-slate-500'}`}>Full-Stack Designer • San Francisco, CA</p>
        </div>
      </div>
    </div>

    <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className={`p-8 rounded-3xl border space-y-6 ${isDarkMode ? 'bg-white/5 border-white/5 shadow-sm' : 'bg-white border-slate-100 shadow-sm'}`}>
        <h3 className={`text-sm font-bold uppercase tracking-widest ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>About</h3>
        <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-white/70' : 'text-slate-600'}`}>
          Product Designer specializing in UI/UX and motion design. Currently building the future of internal tools at SnowUI.
        </p>
        <div className={`space-y-4 pt-4 border-t ${isDarkMode ? 'border-white/5' : 'border-slate-50'}`}>
          <div className="flex items-center space-x-3">
             <span className={`text-xs font-bold uppercase w-20 ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>Joined:</span>
             <span className={`text-xs font-medium ${isDarkMode ? 'text-white/80' : 'text-slate-700'}`}>June 2022</span>
          </div>
          <div className="flex items-center space-x-3">
             <span className={`text-xs font-bold uppercase w-20 ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>Email:</span>
             <span className="text-xs font-medium text-blue-600">bye@snowui.com</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <h3 className={`text-sm font-bold uppercase tracking-widest px-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Feed</h3>
        {[
          { type: 'post', content: 'Just released the new project dashboard kit! 🎨', time: '2h ago' },
          { type: 'milestone', content: 'Reached 10k followers on Dribbble today! 🎉', time: '1d ago' },
          { type: 'post', content: 'What are your favorite React icon libraries?', time: '3d ago' },
        ].map((item, i) => (
          <div key={i} className={`p-6 rounded-3xl transition-transform hover:scale-[1.01] cursor-pointer ${isDarkMode ? 'bg-white/5 hover:bg-white/10' : 'bg-slate-50 hover:bg-slate-100'}`}>
            <p className={`text-sm font-medium mb-2 ${isDarkMode ? 'text-white/90' : 'text-slate-800'}`}>{item.content}</p>
            <span className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default UserProfile;
