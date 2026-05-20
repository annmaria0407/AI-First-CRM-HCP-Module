import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Header from '../Layout/Header';
import { fetchInteractions } from '../../store/interactionSlice';
import { Search, Filter, Download } from 'lucide-react';

const InteractionHistory = () => {
  const dispatch = useDispatch();
  const { history, loading } = useSelector((state) => state.interaction);

  useEffect(() => {
    dispatch(fetchInteractions());
  }, [dispatch]);

  return (
    <div className="flex flex-col h-full">
      <Header title="Interaction History" />
      <div className="p-8">
        <div className="bg-[#1E293B] rounded-xl border border-[#334155] shadow-xl overflow-hidden">
          <div className="p-6 border-b border-[#334155] flex justify-between items-center bg-[#0F172A44]">
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={16} />
                <input
                  type="text"
                  placeholder="Filter by HCP..."
                  className="bg-[#0F172A] border border-[#334155] rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-[#3B82F6]"
                />
              </div>
              <button className="flex items-center gap-2 bg-[#0F172A] border border-[#334155] text-[#94A3B8] px-4 py-2 rounded-lg text-sm font-medium hover:text-white transition-all">
                <Filter size={16} />
                Filters
              </button>
            </div>
            <button className="flex items-center gap-2 bg-[#3B82F6] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#2563EB] transition-all">
              <Download size={16} />
              Export CSV
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[#94A3B8] text-xs uppercase tracking-wider bg-[#0F172A22]">
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">HCP ID</th>
                  <th className="px-6 py-4 font-semibold">Type</th>
                  <th className="px-6 py-4 font-semibold">Duration</th>
                  <th className="px-6 py-4 font-semibold">Products</th>
                  <th className="px-6 py-4 font-semibold">Sentiment</th>
                  <th className="px-6 py-4 font-semibold">AI Summary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#334155]">
                {history.map((item) => (
                  <tr key={item.id} className="text-sm hover:bg-[#3B82F608] transition-colors cursor-pointer group">
                    <td className="px-6 py-4 text-[#94A3B8] whitespace-nowrap">
                      {new Date(item.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-white font-medium">{item.hcp_id}</td>
                    <td className="px-6 py-4">
                      <span className="bg-[#334155] px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-tight text-[#F1F5F9] border border-[#475569]">
                        {item.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[#94A3B8]">{item.duration_minutes}m</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1 flex-wrap max-w-[150px]">
                        {item.products_discussed?.slice(0, 2).map((p, i) => (
                          <span key={i} className="text-[10px] bg-[#3B82F611] text-[#3B82F6] px-1.5 py-0.5 rounded border border-[#3B82F622]">
                            {p}
                          </span>
                        ))}
                        {item.products_discussed?.length > 2 && (
                          <span className="text-[10px] text-[#94A3B8]">+{item.products_discussed.length - 2} more</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`text-xs font-bold ${
                        item.sentiment_score > 0.3 ? 'text-[#10B981]' : 
                        item.sentiment_score < -0.3 ? 'text-red-400' : 'text-[#F59E0B]'
                      }`}>
                        {(item.sentiment_score || 0).toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[#94A3B8] max-w-sm">
                      <p className="truncate group-hover:whitespace-normal transition-all duration-300">
                        {item.ai_summary}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 bg-[#0F172A44] border-t border-[#334155] flex justify-between items-center">
            <span className="text-xs text-[#94A3B8]">Showing {history.length} interactions</span>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-[#1E293B] border border-[#334155] text-xs rounded hover:bg-[#334155] transition-colors disabled:opacity-50">Previous</button>
              <button className="px-3 py-1 bg-[#1E293B] border border-[#334155] text-xs rounded hover:bg-[#334155] transition-colors">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractionHistory;
