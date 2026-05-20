import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Header from '../Layout/Header';
import { fetchHCPs } from '../../store/hcpSlice';
import { User, Mail, Phone, MapPin, Building2, Award } from 'lucide-react';

const HCPProfile = () => {
  const dispatch = useDispatch();
  const { list: hcps, loading } = useSelector((state) => state.hcp);

  useEffect(() => {
    dispatch(fetchHCPs());
  }, [dispatch]);

  return (
    <div className="flex flex-col h-full">
      <Header title="HCP Profiles" />
      <div className="p-8">
        <div className="grid grid-cols-3 gap-6">
          {hcps.map((hcp) => (
            <div key={hcp.id} className="bg-[#1E293B] rounded-xl border border-[#334155] shadow-lg overflow-hidden flex flex-col">
              <div className="p-6 border-b border-[#334155] bg-[#3B82F611] flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#3B82F6] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {hcp.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{hcp.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-[#3B82F6] font-bold uppercase tracking-wider">
                    <Award size={12} />
                    Tier {hcp.tier} • {hcp.specialty}
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-4 flex-1">
                <div className="flex items-center gap-3 text-[#94A3B8] text-sm">
                  <Building2 size={16} />
                  <span>{hcp.institution}</span>
                </div>
                <div className="flex items-center gap-3 text-[#94A3B8] text-sm">
                  <Mail size={16} />
                  <span>{hcp.email}</span>
                </div>
                <div className="flex items-center gap-3 text-[#94A3B8] text-sm">
                  <Phone size={16} />
                  <span>{hcp.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-[#94A3B8] text-sm">
                  <MapPin size={16} />
                  <span>{hcp.territory}</span>
                </div>
              </div>
              <div className="p-4 bg-[#0F172A] flex gap-2">
                <button className="flex-1 bg-[#1E293B] border border-[#334155] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#334155] transition-colors">
                  View Timeline
                </button>
                <button className="flex-1 bg-[#3B82F6] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#2563EB] transition-colors">
                  New Interaction
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HCPProfile;
