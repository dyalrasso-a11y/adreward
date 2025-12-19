
import React from 'react';
import { Ad } from '../types';
import { Play, Clock, DollarSign } from 'lucide-react';

interface AdCardProps {
  ad: Ad;
  onWatch: (ad: Ad) => void;
}

const AdCard: React.FC<AdCardProps> = ({ ad, onWatch }) => {
  return (
    <div className="glass-morphism rounded-2xl overflow-hidden transition-all hover:scale-[1.02] hover:shadow-xl group">
      <div className="relative aspect-video">
        <img src={ad.thumbnail} alt={ad.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
           <button 
            onClick={() => onWatch(ad)}
            className="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-full shadow-lg transform transition-transform active:scale-90"
           >
             <Play size={32} fill="currentColor" />
           </button>
        </div>
        <div className="absolute top-3 left-3 bg-yellow-500/90 text-black text-xs font-bold px-2 py-1 rounded">
          {ad.category}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-1">{ad.title}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-1">{ad.description}</p>
        <div className="flex justify-between items-center text-sm font-semibold">
          <div className="flex items-center text-green-400">
            <DollarSign size={16} className="ml-1" />
            <span>+{ad.reward.toFixed(2)}$</span>
          </div>
          <div className="flex items-center text-blue-400">
            <Clock size={16} className="ml-1" />
            <span>{ad.duration}ث</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdCard;

// Lucide icons need to be imported globally or here
import { LucideIcon } from 'lucide-react';
