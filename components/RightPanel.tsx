
import React from 'react';
import { HiOutlineCheckCircle, HiOutlineUserAdd, HiOutlineRss } from 'react-icons/hi';

const NotificationItem: React.FC<{ icon: React.ReactNode; text: string; time: string; isDarkMode: boolean }> = ({ icon, text, time, isDarkMode }) => (
  <div className="flex items-start space-x-4 mb-5 group cursor-default">
    <div className={`mt-0.5 p-1.5 rounded-lg transition-colors ${isDarkMode ? 'bg-white/5 group-hover:bg-white/10' : 'bg-slate-100 group-hover:bg-slate-200'}`}>
      {icon}
    </div>
    <div className="flex-1">
      <p className={`text-xs leading-tight mb-1 ${isDarkMode ? 'text-white/80' : 'text-slate-800'}`}>{text}</p>
      <p className={`text-[10px] font-bold uppercase tracking-tighter ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>{time}</p>
    </div>
  </div>
);

const ActivityItem: React.FC<{ image: string; text: string; time: string; isDarkMode: boolean }> = ({ image, text, time, isDarkMode }) => (
  <div className="flex items-start space-x-4 mb-5 group cursor-default">
    <div className="relative">
      <img src={image} alt="" className="w-7 h-7 rounded-full border border-white/10" />
      <div className={`absolute -right-1 -bottom-1 w-2 h-2 rounded-full border ${isDarkMode ? 'bg-blue-500 border-[#1C1C1C]' : 'bg-blue-500 border-white'}`}></div>
    </div>
    <div className="flex-1">
      <p className={`text-xs leading-tight mb-1 ${isDarkMode ? 'text-white/80' : 'text-slate-800'}`}>{text}</p>
      <p className={`text-[10px] font-bold uppercase tracking-tighter ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>{time}</p>
    </div>
  </div>
);

const ContactItem: React.FC<{ image: string; name: string; isDarkMode: boolean }> = ({ image, name, isDarkMode }) => (
  <div className={`flex items-center space-x-3 mb-2 cursor-pointer p-1 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-white/5' : 'hover:bg-slate-50'}`}>
    <img src={image} alt="" className="w-7 h-7 rounded-full" />
    <span className={`text-xs font-medium ${isDarkMode ? 'text-white/70' : 'text-slate-700'}`}>{name}</span>
  </div>
);

const RightPanel: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  return (
    <aside className={`w-72 border-l flex flex-col p-6 overflow-y-auto shrink-0 hidden xl:flex ${isDarkMode ? 'bg-[#1C1C1C] border-white/5' : 'bg-white border-slate-100'}`}>
      {/* Notifications */}
      <section className="mb-8">
        <h3 className={`text-xs font-bold mb-6 uppercase tracking-widest ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Notifications</h3>
        <NotificationItem isDarkMode={isDarkMode} icon={<HiOutlineCheckCircle className="text-blue-500 text-sm" />} text="You fixed a bug." time="Just now" />
        <NotificationItem isDarkMode={isDarkMode} icon={<HiOutlineUserAdd className="text-slate-500 text-sm" />} text="New user registered." time="59 minutes ago" />
        <NotificationItem isDarkMode={isDarkMode} icon={<HiOutlineCheckCircle className="text-blue-500 text-sm" />} text="You fixed a bug." time="12 hours ago" />
        <NotificationItem isDarkMode={isDarkMode} icon={<HiOutlineRss className="text-slate-500 text-sm" />} text="Andi Lane subscribed to you." time="Today, 11:59 AM" />
      </section>

      {/* Activities */}
      <section className="mb-8">
        <h3 className={`text-xs font-bold mb-6 uppercase tracking-widest ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Activities</h3>
        <ActivityItem isDarkMode={isDarkMode} image="https://picsum.photos/seed/a1/32/32" text="Changed the style." time="Just now" />
        <ActivityItem isDarkMode={isDarkMode} image="https://picsum.photos/seed/a2/32/32" text="Released a new version." time="59 minutes ago" />
        <ActivityItem isDarkMode={isDarkMode} image="https://picsum.photos/seed/a3/32/32" text="Submitted a bug." time="12 hours ago" />
        <ActivityItem isDarkMode={isDarkMode} image="https://picsum.photos/seed/a4/32/32" text="Modified A data in Page X." time="Today, 11:59 AM" />
        <ActivityItem isDarkMode={isDarkMode} image="https://picsum.photos/seed/a5/32/32" text="Deleted a page in Project X." time="Feb 2, 2025" />
      </section>

      {/* Contacts */}
      <section>
        <h3 className={`text-xs font-bold mb-6 uppercase tracking-widest ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Contacts</h3>
        <ContactItem isDarkMode={isDarkMode} image="https://picsum.photos/seed/c1/32/32" name="Natali Craig" />
        <ContactItem isDarkMode={isDarkMode} image="https://picsum.photos/seed/c2/32/32" name="Drew Cano" />
        <ContactItem isDarkMode={isDarkMode} image="https://picsum.photos/seed/c3/32/32" name="Andi Lane" />
        <ContactItem isDarkMode={isDarkMode} image="https://picsum.photos/seed/c4/32/32" name="Koray Okumus" />
        <ContactItem isDarkMode={isDarkMode} image="https://picsum.photos/seed/c5/32/32" name="Kate Morrison" />
        <ContactItem isDarkMode={isDarkMode} image="https://picsum.photos/seed/c6/32/32" name="Melody Macy" />
      </section>
    </aside>
  );
};

export default RightPanel;
