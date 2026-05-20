import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHCPs } from '../../store/hcpSlice';
import { logInteraction } from '../../store/interactionSlice';

const FormView = () => {
  const dispatch = useDispatch();
  const { list: hcps } = useSelector((state) => state.hcp);
  
  const [formData, setFormData] = useState({
    hcp_id: '',
    type: 'In-Person',
    date: new Date().toISOString().split('T')[0],
    duration_minutes: 30,
    products_discussed: [],
    objectives: '',
    outcomes: '',
    next_steps: '',
    raw_notes: ''
  });

  const [productInput, setProductInput] = useState('');

  useEffect(() => {
    dispatch(fetchHCPs());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(logInteraction(formData)).then(() => {
      alert('Interaction logged successfully!');
      // Reset or redirect
    });
  };

  const handleAddProduct = (e) => {
    if (e.key === 'Enter' && productInput) {
      e.preventDefault();
      setFormData({
        ...formData,
        products_discussed: [...formData.products_discussed, productInput]
      });
      setProductInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-[#1E293B] p-8 rounded-xl border border-[#334155] shadow-xl">
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#94A3B8]">HCP Name</label>
            <select
              value={formData.hcp_id}
              onChange={(e) => setFormData({ ...formData, hcp_id: e.target.value })}
              className="bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#3B82F6] transition-colors"
              required
            >
              <option value="">Select HCP...</option>
              {hcps.map((hcp) => (
                <option key={hcp.id} value={hcp.id}>{hcp.name} ({hcp.specialty})</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#94A3B8]">Interaction Type</label>
            <div className="flex bg-[#0F172A] rounded-lg p-1 border border-[#334155]">
              {['In-Person', 'Virtual', 'Phone', 'Email'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, type })}
                  className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-all ${
                    formData.type === type ? 'bg-[#3B82F6] text-white' : 'text-[#94A3B8]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#94A3B8]">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#3B82F6]"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#94A3B8]">Duration (min)</label>
            <input
              type="number"
              value={formData.duration_minutes}
              onChange={(e) => setFormData({ ...formData, duration_minutes: parseInt(e.target.value) })}
              className="bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#3B82F6]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 mb-6">
          <label className="text-sm font-medium text-[#94A3B8]">Products Discussed</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {formData.products_discussed.map((p, idx) => (
              <span key={idx} className="bg-[#3B82F622] text-[#3B82F6] border border-[#3B82F6] px-3 py-1 rounded-full text-xs font-medium">
                {p}
              </span>
            ))}
          </div>
          <input
            type="text"
            value={productInput}
            onChange={(e) => setProductInput(e.target.value)}
            onKeyDown={handleAddProduct}
            placeholder="Type and press Enter..."
            className="bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#3B82F6]"
          />
        </div>

        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#94A3B8]">Objectives</label>
            <textarea
              value={formData.objectives}
              onChange={(e) => setFormData({ ...formData, objectives: e.target.value })}
              className="bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-2.5 h-24 resize-none focus:outline-none focus:border-[#3B82F6]"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#94A3B8]">Outcomes</label>
            <textarea
              value={formData.outcomes}
              onChange={(e) => setFormData({ ...formData, outcomes: e.target.value })}
              className="bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-2.5 h-24 resize-none focus:outline-none focus:border-[#3B82F6]"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#94A3B8]">Next Steps</label>
            <textarea
              value={formData.next_steps}
              onChange={(e) => setFormData({ ...formData, next_steps: e.target.value })}
              className="bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-2.5 h-24 resize-none focus:outline-none focus:border-[#3B82F6]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 mb-8">
          <label className="text-sm font-medium text-[#94A3B8]">Raw Notes (for AI Analysis)</label>
          <textarea
            value={formData.raw_notes}
            onChange={(e) => setFormData({ ...formData, raw_notes: e.target.value })}
            className="bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-3 h-40 resize-none focus:outline-none focus:border-[#3B82F6]"
            placeholder="Paste your meeting notes here..."
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white font-bold py-4 rounded-lg transition-all shadow-lg shadow-blue-500/20"
        >
          Submit Interaction
        </button>
      </div>
    </form>
  );
};

export default FormView;
