import React from 'react';
import { Home, Wrench, Zap, Leaf, Settings, Paintbrush, Star, DollarSign, DivideIcon as LucideIcon } from 'lucide-react';

const iconMap = {
  home: Home,
  wrench: Wrench,
  zap: Zap,
  leaf: Leaf,
  settings: Settings,
  paintbrush: Paintbrush,
};

export default function ServiceCard({ service, onBookNow }) {
  const Icon = iconMap[service.icon] || Settings;

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300 hover:scale-105 group">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
              <Icon className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent">{service.name}</h3>
              <div className="flex items-center space-x-1 mt-1">
                <DollarSign className="h-4 w-4 text-green-600" />
                <span className="bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent font-medium">From ${service.basePrice}</span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-gray-600 mb-4 line-clamp-3">{service.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
            <span className="text-sm text-gray-600">4.8 (120+ reviews)</span>
          </div>
          
          <button
            onClick={() => onBookNow(service)}
            className="bg-gradient-to-r from-blue-600 to-emerald-500 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-emerald-600 transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}


