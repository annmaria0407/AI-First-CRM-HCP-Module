import React, { useState } from 'react';
import Header from '../Layout/Header';
import FormView from './FormView';
import ChatView from './ChatView';

const LogInteraction = () => {
  const [activeTab, setActiveTab] = useState('form');

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header title="Log Interaction" />
      
      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-4xl mx-auto">
          {/* Tab Switcher */}
          <div className="flex bg-[#1E293B] p-1 rounded-lg w-fit mb-8 border border-[#334155]">
            <button
              onClick={() => setActiveTab('form')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'form'
                  ? 'bg-[#3B82F6] text-white'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              📋 Structured Form
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'chat'
                  ? 'bg-[#3B82F6] text-white'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              🤖 AI Assistant
            </button>
          </div>

          {activeTab === 'form' ? <FormView /> : <ChatView />}
        </div>
      </div>
    </div>
  );
};

export default LogInteraction;
