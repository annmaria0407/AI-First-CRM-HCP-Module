import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Header from '../Layout/Header';
import { fetchInteractions } from '../../store/interactionSlice';
import { Users, Calendar, TrendingUp, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { history, loading } = useSelector((state) => state.interaction);

  useEffect(() => {
    dispatch(fetchInteractions());
  }, [dispatch]);

  const stats = [
    { title: 'Total Interactions', value: history.length, icon: <Calendar className="text-[#3B82F6]" />, trend: '+12%' },
    { title: 'Active HCPs', value: '42', icon: <Users className="text-[#10B981]" />, trend: '+5%' },
    { title: 'Average Sentiment', value: '0.72', icon: <TrendingUp className="text-[#F59E0B]" />, trend: '+8%' },
    { title: 'Pending Follow-ups', value: '7', icon: <AlertCircle className="text-red-400" />, trend: '-2' },
  ];

  return (
    <div className="flex flex-col h-full">
      <Header title="Field Dashboard" />
      <div className="p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-[#1E293B] p-6 rounded-xl border border-[#334155] shadow-lg">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-[#0F172A] rounded-lg">{stat.icon}</div>
                <span className={`text-xs font-bold ${stat.trend.startsWith('+') ? 'text-[#10B981]' : 'text-red-400'}`}>
                  {stat.trend}
                </span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-[#94A3B8] font-medium">{stat.title}</div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-[#1E293B] rounded-xl border border-[#334155] shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-[#334155] flex justify-between items-center">
            <h3 className="font-bold text-white">Recent Interactions</h3>
            <button className="text-sm text-[#3B82F6] font-medium hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[#94A3B8] text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">HCP</th>
                  <th className="px-6 py-4 font-semibold">Type</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Sentiment</th>
                  <th className="px-6 py-4 font-semibold">AI Summary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#334155]">
                {history.slice(0, 5).map((item) => (
                  <tr key={item.id} className="text-sm hover:bg-[#0F172A] transition-colors">
                    <td className="px-6 py-4 text-white font-medium">{item.hcp_id}</td>
                    <td className="px-6 py-4">
                      <span className="bg-[#334155] px-2 py-1 rounded text-xs text-[#F1F5F9]">{item.type}</span>
                    </td>
                    <td className="px-6 py-4 text-[#94A3B8]">{new Date(item.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-1.5 bg-[#334155] rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-[#10B981]" 
                            style={{ width: `${(item.sentiment_score + 1) * 50}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-[#10B981]">{(item.sentiment_score || 0).toFixed(1)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[#94A3B8] max-w-xs truncate">{item.ai_summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
