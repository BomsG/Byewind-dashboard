
import React from 'react';

// Define props interface
interface ProjectsProps {
  isDarkMode: boolean;
}

const projects = [
  { name: 'Marketing Website', progress: 85, team: 4, status: 'On Track', color: 'bg-blue-600' },
  { name: 'Mobile Application', progress: 42, team: 8, status: 'At Risk', color: 'bg-amber-500' },
  { name: 'Brand Identity', progress: 100, team: 2, status: 'Completed', color: 'bg-green-600' },
  { name: 'User Research', progress: 15, team: 3, status: 'On Track', color: 'bg-blue-600' },
  { name: 'API Integration', progress: 60, team: 5, status: 'On Track', color: 'bg-blue-600' },
  { name: 'Cloud Migration', progress: 5, team: 6, status: 'Delayed', color: 'bg-red-600' },
];

const Projects: React.FC<ProjectsProps> = ({ isDarkMode }) => (
  <div className="p-8 space-y-8 animate-in fade-in duration-500">
    <div className="flex items-center justify-between">
      <h1 className={`text-xs font-bold uppercase tracking-widest ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Active Projects</h1>
      <div className="flex space-x-2">
        <div className={`w-8 h-8 rounded-full bg-slate-200 border-2 -mr-3 z-30 ${isDarkMode ? 'border-zinc-900' : 'border-white'}`}></div>
        <div className={`w-8 h-8 rounded-full bg-slate-300 border-2 -mr-3 z-20 ${isDarkMode ? 'border-zinc-900' : 'border-white'}`}></div>
        <div className={`w-8 h-8 rounded-full bg-slate-400 border-2 z-10 ${isDarkMode ? 'border-zinc-900' : 'border-white'}`}></div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project, i) => (
        <div key={i} className={`p-6 rounded-3xl border transition-all group ${isDarkMode ? 'bg-white/5 border-white/5 hover:bg-white/10' : 'bg-white border-slate-100 shadow-sm hover:shadow-md'}`}>
          <div className="flex items-center justify-between mb-4">
            <h4 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{project.name}</h4>
            <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${project.status === 'Completed' ? 'bg-green-100 text-green-700' : (isDarkMode ? 'bg-white/10 text-white/60' : 'bg-slate-100 text-slate-600')}`}>
              {project.status}
            </span>
          </div>
          <p className={`text-[11px] font-medium mb-6 ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>Last updated 2 hours ago by ByeWind</p>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-bold">
              <span className={`${isDarkMode ? 'text-white/40' : 'text-slate-500'}`}>Progress</span>
              <span className={`${isDarkMode ? 'text-white/80' : 'text-slate-900'}`}>{project.progress}%</span>
            </div>
            <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDarkMode ? 'bg-white/10' : 'bg-slate-100'}`}>
              <div className={`h-full ${project.color} rounded-full transition-all duration-1000`} style={{ width: `${project.progress}%` }}></div>
            </div>
          </div>

          <div className={`mt-6 pt-6 border-t flex items-center justify-between ${isDarkMode ? 'border-white/5' : 'border-slate-50'}`}>
            <div className="flex items-center space-x-1">
              <span className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-white/20' : 'text-slate-400'}`}>Team:</span>
              <span className={`text-[10px] font-bold ${isDarkMode ? 'text-white/70' : 'text-slate-900'}`}>{project.team} members</span>
            </div>
            <button className="text-xs font-bold text-blue-600 hover:underline">View Details</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Projects;
