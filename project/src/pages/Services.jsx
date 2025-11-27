import React, { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ServiceCard from '../components/ServiceCard';
import BookingModal from '../components/BookingModal';

export default function Services() {
  const { state, dispatch } = useApp();
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = useMemo(() => {
    const cats = ['all', ...new Set(state.services.map(service => service.category))];
    return cats;
  }, [state.services]);

  const filteredServices = useMemo(() => {
    return state.services.filter(service => {
      const matchesSearch = service.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
                          service.description.toLowerCase().includes(state.searchTerm.toLowerCase());
      const matchesCategory = state.selectedCategory === 'all' || service.category === state.selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [state.services, state.searchTerm, state.selectedCategory]);

  const handleBookNow = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent mb-4">
          Our Services
        </h1>
        <p className="text-xl bg-gradient-to-r from-gray-700 via-blue-600 to-teal-600 bg-clip-text text-transparent max-w-2xl mx-auto">
          Browse our comprehensive range of professional home services. 
          Quality service, transparent pricing, and guaranteed satisfaction.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search services..."
              value={state.searchTerm}
              onChange={(e) => dispatch({ type: 'SET_SEARCH_TERM', payload: e.target.value })}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              value={state.selectedCategory}
              onChange={(e) => dispatch({ type: 'SET_SELECTED_CATEGORY', payload: e.target.value })}
              className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onBookNow={handleBookNow}
          />
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-12">
          <p className="text-xl text-gray-500 mb-4">No services found matching your criteria.</p>
          <button
            onClick={() => {
              dispatch({ type: 'SET_SEARCH_TERM', payload: '' });
              dispatch({ type: 'SET_SELECTED_CATEGORY', payload: 'all' });
            }}
            className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Booking Modal */}
      {selectedService && (
        <BookingModal
          service={selectedService}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}


