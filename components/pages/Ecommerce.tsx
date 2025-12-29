
import React from 'react';

// Define the props interface to include isDarkMode
interface EcommerceProps {
  isDarkMode: boolean;
}

const orders = [
  { id: '#ORD-7712', customer: 'Natali Craig', date: 'Feb 2, 2025', amount: '$1,200.00', status: 'Completed', color: 'bg-green-100 text-green-700' },
  { id: '#ORD-7713', customer: 'Drew Cano', date: 'Feb 1, 2025', amount: '$850.50', status: 'In Progress', color: 'bg-blue-100 text-blue-700' },
  { id: '#ORD-7714', customer: 'Andi Lane', date: 'Jan 30, 2025', amount: '$2,400.00', status: 'Completed', color: 'bg-green-100 text-green-700' },
  { id: '#ORD-7715', customer: 'Koray Okumus', date: 'Jan 28, 2025', amount: '$420.00', status: 'Pending', color: 'bg-slate-100 text-slate-700' },
  { id: '#ORD-7716', customer: 'Kate Morrison', date: 'Jan 25, 2025', amount: '$3,100.00', status: 'Canceled', color: 'bg-red-100 text-red-700' },
];

const Ecommerce: React.FC<EcommerceProps> = ({ isDarkMode }) => (
  <div className="p-8 space-y-8 animate-in fade-in duration-500">
    <div className="flex items-center justify-between">
      <h1 className={`text-xs font-bold uppercase tracking-widest ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>eCommerce Overview</h1>
      <button className={`${isDarkMode ? 'bg-white text-black' : 'bg-black text-white'} px-4 py-2 rounded-lg text-xs font-bold hover:opacity-80 transition-opacity`}>Export CSV</button>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className={`lg:col-span-2 rounded-3xl p-6 border ${isDarkMode ? 'bg-white/5 border-white/5' : 'bg-white border-slate-100 shadow-sm'}`}>
        <h3 className={`text-sm font-bold mb-6 uppercase tracking-wider ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className={`text-[10px] font-bold uppercase tracking-tighter border-b ${isDarkMode ? 'text-white/30 border-white/5' : 'text-slate-400 border-slate-50'}`}>
                <th className="pb-4">Order ID</th>
                <th className="pb-4">Customer</th>
                <th className="pb-4">Date</th>
                <th className="pb-4">Amount</th>
                <th className="pb-4">Status</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isDarkMode ? 'divide-white/5' : 'divide-slate-50'}`}>
              {orders.map((order) => (
                <tr key={order.id} className={`text-xs group transition-colors ${isDarkMode ? 'hover:bg-white/5' : 'hover:bg-slate-50'}`}>
                  <td className={`py-4 font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{order.id}</td>
                  <td className={`py-4 ${isDarkMode ? 'text-white/60' : 'text-slate-600'}`}>{order.customer}</td>
                  <td className={`py-4 ${isDarkMode ? 'text-white/40' : 'text-slate-500'}`}>{order.date}</td>
                  <td className={`py-4 font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{order.amount}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-[9px] font-bold uppercase ${order.color}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={`rounded-3xl p-6 ${isDarkMode ? 'bg-white/5' : 'bg-slate-50'}`}>
        <h3 className={`text-sm font-bold mb-6 uppercase tracking-wider ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Top Products</h3>
        <div className="space-y-4">
          {[
            { name: 'Snowy Sneakers', sales: '1,204', price: '$120' },
            { name: 'Minimalist Watch', sales: '840', price: '$250' },
            { name: 'Leather Bag', sales: '612', price: '$400' },
            { name: 'Canvas Tote', sales: '450', price: '$45' },
          ].map((product, i) => (
            <div key={i} className={`flex items-center justify-between p-3 rounded-2xl shadow-sm ${isDarkMode ? 'bg-white/5' : 'bg-white'}`}>
              <div>
                <p className={`text-xs font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{product.name}</p>
                <p className={`text-[10px] font-medium ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>{product.sales} sales</p>
              </div>
              <p className="text-xs font-bold text-blue-600">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Ecommerce;
