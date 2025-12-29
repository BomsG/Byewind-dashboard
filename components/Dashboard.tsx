
import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';
import { HiOutlineArrowSmUp, HiOutlineArrowSmDown, HiOutlineChevronDown } from 'react-icons/hi';

const lineData = [
  { name: 'Jan', current: 12000, last: 8000 },
  { name: 'Feb', current: 18000, last: 13000 },
  { name: 'Mar', current: 15000, last: 21000 },
  { name: 'Apr', current: 24000, last: 14000 },
  { name: 'May', current: 28000, last: 18000 },
  { name: 'Jun', current: 21000, last: 26000 },
  { name: 'Jul', current: 25000, last: 31000 },
];

const barData = [
  { name: 'Linux', value: 18000, color: '#A8C5DA' },
  { name: 'Mac', value: 27000, color: '#C1E2F4' },
  { name: 'iOS', value: 21000, color: '#1C1C1C' },
  { name: 'Windows', value: 28000, color: '#A1E3CB' },
  { name: 'Android', value: 12000, color: '#B1E3FF' },
  { name: 'Other', value: 24000, color: '#A8C5DA' },
];

const pieData = [
  { name: 'United States', value: 52.1, color: '#1C1C1C' },
  { name: 'Canada', value: 22.8, color: '#BAEDBD' },
  { name: 'Mexico', value: 13.9, color: '#C1E2F4' },
  { name: 'Other', value: 11.2, color: '#95A4FC' },
];

const websites = [
  { name: 'Google', barWidth: 'w-[80%]' },
  { name: 'YouTube', barWidth: 'w-[60%]' },
  { name: 'Instagram', barWidth: 'w-[50%]' },
  { name: 'Pinterest', barWidth: 'w-[70%]' },
  { name: 'Facebook', barWidth: 'w-[30%]' },
  { name: 'Twitter', barWidth: 'w-[20%]' },
];

const StatCard: React.FC<{ title: string; value: string; trend: string; isPositive: boolean; bgColor: string }> = ({ title, value, trend, isPositive, bgColor }) => (
  <div className={`p-6 rounded-3xl flex flex-col justify-between transition-transform duration-200 hover:translate-y-[-2px] cursor-default shadow-sm ${bgColor}`}>
    <p className="text-xs font-semibold text-slate-900 mb-2">{title}</p>
    <div className="flex items-center justify-between">
      <h4 className="text-2xl font-bold text-slate-900 tracking-tight">{value}</h4>
      <div className={`flex items-center text-[11px] font-bold ${isPositive ? 'text-slate-900' : 'text-slate-900'}`}>
        <span>{trend}</span>
        {isPositive ? <HiOutlineArrowSmUp className="ml-0.5" /> : <HiOutlineArrowSmDown className="ml-0.5" />}
      </div>
    </div>
  </div>
);

const Dashboard: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  const [timeRange, setTimeRange] = useState('Today');
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);

  return (
    <div className={`p-8 space-y-8 max-w-[1400px] mx-auto animate-in fade-in duration-700`}>
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <h1 className={`text-xs font-bold uppercase tracking-widest ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Overview</h1>
        
        <div className="relative">
          <button 
            onClick={() => setIsTimeDropdownOpen(!isTimeDropdownOpen)}
            className={`flex items-center space-x-1 text-[11px] font-bold transition-colors p-1.5 rounded-lg ${isDarkMode ? 'text-white/60 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
          >
            <span>{timeRange}</span>
            <HiOutlineChevronDown className={`transition-transform duration-200 ${isTimeDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isTimeDropdownOpen && (
            <div className={`absolute right-0 mt-2 w-32 rounded-xl shadow-2xl border z-50 overflow-hidden py-1 animate-in zoom-in-95 duration-200 ${isDarkMode ? 'bg-[#252525] border-white/5' : 'bg-white border-slate-100'}`}>
              {['Today', 'Yesterday', 'Last 7 Days'].map((option) => (
                <div 
                  key={option}
                  onClick={() => {
                    setTimeRange(option);
                    setIsTimeDropdownOpen(false);
                  }}
                  className={`px-4 py-2 text-xs font-medium cursor-pointer transition-colors ${timeRange === option ? (isDarkMode ? 'text-blue-400 bg-white/5' : 'text-blue-600 bg-blue-50') : (isDarkMode ? 'text-white/60 hover:bg-white/5' : 'text-slate-600 hover:bg-slate-50')}`}
                >
                  {option}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Summary Stats - Specific Pastel Colors from Image */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Views" value="7,265" trend="+11.01%" isPositive={true} bgColor="bg-[#E3F5FF]" />
        <StatCard title="Visits" value="3,671" trend="-0.03%" isPositive={false} bgColor="bg-[#E5ECF6]" />
        <StatCard title="New Users" value="156" trend="+15.03%" isPositive={true} bgColor="bg-[#E3F5FF]" />
        <StatCard title="Active Users" value="2,318" trend="+6.08%" isPositive={true} bgColor="bg-[#F2F9F9]" />
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className={`lg:col-span-2 rounded-3xl p-8 relative overflow-hidden ${isDarkMode ? 'bg-white/5' : 'bg-slate-50'}`}>
          <div className="flex flex-wrap items-center gap-6 mb-8 relative z-10">
            <h3 className={`text-xs font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Total Users</h3>
            <div className={`flex space-x-4 text-[11px] font-bold ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>
              <span className="cursor-pointer hover:text-white transition-colors">Total Projects</span>
              <span className="cursor-pointer hover:text-white transition-colors">Operating Status</span>
            </div>
            <div className="ml-auto flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${isDarkMode ? 'bg-white' : 'bg-slate-900'}`}></div>
                <span className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-white/60' : 'text-slate-600'}`}>This year</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${isDarkMode ? 'bg-white/30' : 'bg-blue-300'}`}></div>
                <span className={`text-[10px] font-bold uppercase ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>Last year</span>
              </div>
            </div>
          </div>
          <div className="h-64 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData} margin={{ top: 5, right: 30, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? "rgba(255,255,255,0.05)" : "#E2E8F0"} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: isDarkMode ? 'rgba(255,255,255,0.2)' : '#94A3B8', fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: isDarkMode ? 'rgba(255,255,255,0.2)' : '#94A3B8', fontWeight: 600 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: isDarkMode ? '#252525' : '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', color: isDarkMode ? '#fff' : '#000' }} 
                />
                <Line type="monotone" dataKey="current" stroke={isDarkMode ? "#A8C5DA" : "#0F172A"} strokeWidth={3} dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
                <Line type="monotone" dataKey="last" stroke={isDarkMode ? "rgba(255,255,255,0.15)" : "#93C5FD"} strokeWidth={2} strokeDasharray="6 6" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`rounded-3xl p-8 border transition-all hover:shadow-xl ${isDarkMode ? 'bg-white/5 border-white/5' : 'bg-white border-slate-100 shadow-sm'}`}>
          <h3 className={`text-xs font-bold mb-6 uppercase tracking-wider ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Traffic by Website</h3>
          <div className="space-y-6">
            {websites.map((site) => (
              <div key={site.name} className="flex items-center justify-between group cursor-default">
                <span className={`text-[11px] font-bold w-20 transition-colors uppercase ${isDarkMode ? 'text-white/40 group-hover:text-white/80' : 'text-slate-500 group-hover:text-slate-900'}`}>{site.name}</span>
                <div className={`flex-1 h-1 rounded-full mx-4 overflow-hidden ${isDarkMode ? 'bg-white/10' : 'bg-slate-100'}`}>
                  <div className={`h-full transition-all duration-1000 ease-out ${isDarkMode ? 'bg-white/40' : 'bg-slate-900'} ${site.barWidth}`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className={`rounded-3xl p-8 transition-all ${isDarkMode ? 'bg-white/5' : 'bg-slate-50'}`}>
          <h3 className={`text-xs font-bold mb-8 uppercase tracking-wider ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Traffic by Device</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 5, right: 30, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? "rgba(255,255,255,0.05)" : "#E2E8F0"} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: isDarkMode ? 'rgba(255,255,255,0.2)' : '#94A3B8', fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: isDarkMode ? 'rgba(255,255,255,0.2)' : '#94A3B8', fontWeight: 600 }} />
                <Tooltip cursor={{ fill: isDarkMode ? 'rgba(255,255,255,0.02)' : '#F1F5F9' }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={28}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`rounded-3xl p-8 transition-all ${isDarkMode ? 'bg-white/5' : 'bg-slate-50'}`}>
          <h3 className={`text-xs font-bold mb-8 uppercase tracking-wider ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Traffic by Location</h3>
          <div className="flex flex-col sm:flex-row items-center h-full sm:h-64">
            <div className="w-full sm:w-1/2 h-48 sm:h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={8} dataKey="value" stroke="none">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full sm:w-1/2 space-y-4 px-4 mt-4 sm:mt-0">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center justify-between group cursor-default">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className={`text-[11px] font-bold transition-colors uppercase ${isDarkMode ? 'text-white/40 group-hover:text-white/80' : 'text-slate-600 group-hover:text-slate-900'}`}>{item.name}</span>
                  </div>
                  <span className={`text-xs font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl p-6 flex items-center justify-between border transition-all cursor-pointer ${isDarkMode ? 'bg-white/5 border-white/5 opacity-80 hover:opacity-100' : 'bg-slate-100 border-slate-200 opacity-60 hover:opacity-100'}`}>
        <div className="flex items-center space-x-4">
           <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-sm ${isDarkMode ? 'bg-[#252525]' : 'bg-white'}`}>🎯</div>
           <div>
              <h3 className={`text-xs font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Marketing & SEO</h3>
              <p className={`text-[10px] font-bold uppercase tracking-tight ${isDarkMode ? 'text-white/30' : 'text-slate-500'}`}>Optimization and campaign tracking active</p>
           </div>
        </div>
        <div className="flex space-x-2">
          <div className="w-12 h-4 bg-blue-500/50 rounded-full animate-pulse"></div>
          <div className={`w-12 h-4 rounded-full ${isDarkMode ? 'bg-white/10' : 'bg-slate-300'}`}></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
