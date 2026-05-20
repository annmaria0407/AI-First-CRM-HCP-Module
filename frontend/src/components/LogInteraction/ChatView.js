import React, { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useAgentChat } from '../../hooks/useAgentChat';
import { Send, Bot, User, Loader2 } from 'lucide-react';

const ChatView = () => {
  const { messages, isThinking } = useSelector((state) => state.agent);
  const { list: hcps } = useSelector((state) => state.hcp);
  const { sendMessage } = useAgentChat();
  const [input, setInput] = useState('');
  const [selectedHcpId, setSelectedHcpId] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || !selectedHcpId) return;
    sendMessage(input, selectedHcpId);
    setInput('');
  };

  const quickActions = [
    "Log new interaction",
    "Show HCP profile",
    "Schedule follow-up",
    "Analyze sentiment"
  ];

  return (
    <div className="flex flex-col h-[600px] bg-[#1E293B] rounded-xl border border-[#334155] shadow-xl overflow-hidden">
      {/* HCP Selector for Context */}
      <div className="p-4 bg-[#0F172A] border-b border-[#334155] flex items-center justify-between">
        <span className="text-sm font-medium text-[#94A3B8]">Context:</span>
        <select
          value={selectedHcpId}
          onChange={(e) => setSelectedHcpId(e.target.value)}
          className="bg-[#1E293B] border border-[#334155] rounded-lg px-3 py-1 text-xs focus:outline-none"
        >
          <option value="">Select HCP Context...</option>
          {hcps.map((hcp) => (
            <option key={hcp.id} value={hcp.id}>{hcp.name}</option>
          ))}
        </select>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === 'user' ? 'bg-[#3B82F6]' : 'bg-[#10B981]'
              }`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-[#3B82F6] text-white rounded-tr-none' 
                  : 'bg-[#0F172A] border border-[#334155] text-[#F1F5F9] rounded-tl-none'
              }`}>
                {msg.role === 'assistant' && msg.content.startsWith('{') ? (
                  <InteractionCard data={JSON.parse(msg.content)} />
                ) : (
                  msg.content || (msg.role === 'assistant' && isThinking ? '...' : '')
                )}
              </div>
            </div>
          </div>
        ))}
...
const InteractionCard = ({ data }) => {
  if (data.status !== 'success') return <div>{JSON.stringify(data)}</div>;
  
  return (
    <div className="space-y-3 min-w-[300px]">
      <div className="flex justify-between items-center border-b border-[#334155] pb-2 mb-2">
        <span className="font-bold text-[#10B981]">✓ Interaction Logged</span>
        <span className="text-[10px] bg-[#334155] px-2 py-0.5 rounded text-[#94A3B8]">ID: {data.interaction_id}</span>
      </div>
      <div className="flex items-center gap-2 mb-2">
        <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
          data.sentiment_score > 0 ? 'bg-[#10B98122] text-[#10B981]' : 'bg-red-40022 text-red-400'
        }`}>
          Sentiment: {data.sentiment_score}
        </div>
      </div>
      <div className="text-xs text-[#94A3B8] italic">"{data.ai_summary}"</div>
      <button className="w-full mt-2 bg-[#3B82F622] text-[#3B82F6] border border-[#3B82F644] py-1.5 rounded text-xs font-medium hover:bg-[#3B82F633] transition-colors">
        View Details
      </button>
    </div>
  );
};
        {isThinking && (
          <div className="flex justify-start">
            <div className="flex gap-3 items-center text-[#94A3B8]">
              <div className="w-8 h-8 rounded-full bg-[#10B981] flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div className="flex items-center gap-2 text-xs italic">
                <Loader2 size={14} className="animate-spin" />
                Thinking...
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions & Input */}
      <div className="p-4 bg-[#0F172A] border-t border-[#334155]">
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2 no-scrollbar">
          {quickActions.map((action) => (
            <button
              key={action}
              onClick={() => setInput(action)}
              className="whitespace-nowrap bg-[#1E293B] border border-[#334155] text-[#94A3B8] hover:text-[#3B82F6] hover:border-[#3B82F6] px-3 py-1.5 rounded-full text-xs font-medium transition-all"
            >
              {action}
            </button>
          ))}
        </div>
        <form onSubmit={handleSend} className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={selectedHcpId ? "Ask anything..." : "Please select an HCP first"}
            disabled={!selectedHcpId}
            className="flex-1 bg-[#1E293B] border border-[#334155] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#3B82F6] transition-colors disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!selectedHcpId || !input.trim() || isThinking}
            className="bg-[#3B82F6] hover:bg-[#2563EB] disabled:bg-[#1E293B] text-white p-3 rounded-lg transition-all"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatView;
