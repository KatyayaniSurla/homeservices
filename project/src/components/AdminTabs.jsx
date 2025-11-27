import React, { useState } from 'react';
import { Users, Briefcase, Settings, Calendar, Trash2, CreditCard as Edit, DollarSign, Star, Phone, Mail, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import apiService from '../services/api';

export default function AdminTabs({ activeTab, onTabChange }) {
  const { state, deleteUser, deleteProfessional, deleteService, updateService, updateBooking } = useApp();
  const [editingService, setEditingService] = useState(null);
  const [serviceForm, setServiceForm] = useState({
    name: '',
    description: '',
    basePrice: 0,
    category: '',
  });

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Calendar },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'professionals', label: 'Professionals', icon: Briefcase },
    { id: 'services', label: 'Services', icon: Settings },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
  ];

  const handleDeleteUser = (userId, userName) => {
    if (window.confirm(`Are you sure you want to delete user "${userName}"? This action cannot be undone.`)) {
      deleteUser(userId);
    }
  };

  const handleDeleteProfessional = (professionalId, professionalName) => {
    if (window.confirm(`Are you sure you want to delete professional "${professionalName}"? This action cannot be undone.`)) {
      deleteProfessional(professionalId);
    }
  };

  const handleDeleteService = (serviceId, serviceName) => {
    if (window.confirm(`Are you sure you want to delete service "${serviceName}"? This action cannot be undone.`)) {
      deleteService(serviceId);
    }
  };

  const handleEditService = (service) => {
    setEditingService(service);
    setServiceForm({
      name: service.name,
      description: service.description,
      basePrice: service.basePrice,
      category: service.category,
    });
  };

  const handleUpdateService = (e) => {
    e.preventDefault();
    if (editingService) {
      const updatedService = {
        ...editingService,
        ...serviceForm,
      };
      updateService(updatedService);
      setEditingService(null);
      setServiceForm({ name: '', description: '', basePrice: 0, category: '' });
    }
  };

  const getService = (serviceId) => 
    state.services.find(service => service.id === serviceId);

  const getProfessional = (professionalId) =>
    state.professionals.find(pro => pro.id === professionalId);

  const getUser = (userId) =>
    state.users.find(user => user.id === userId);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'assigned': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-2">
        <div className="flex flex-wrap gap-2">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'users' && (
          <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
            <div className="flex items-center space-x-2 mb-6">
              <Users className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-semibold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent">
                Users Management ({state.users.length})
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Name</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Email</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Phone</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Address</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {state.users.map((user) => (
                    <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{user.name}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-1">
                          <Mail className="h-4 w-4 text-gray-400" />
                          <span>{user.email}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-1">
                          <Phone className="h-4 w-4 text-gray-400" />
                          <span>{user.phone}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span className="truncate max-w-xs">{user.address}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleDeleteUser(user.id, user.name)}
                          className="flex items-center space-x-1 px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span>Delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'professionals' && (
          <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
            <div className="flex items-center space-x-2 mb-6">
              <Briefcase className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-semibold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent">
                Professionals Management ({state.professionals.length})
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Name</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Contact</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Services</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Performance</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {state.professionals.map((professional) => (
                    <tr key={professional.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{professional.name}</td>
                      <td className="py-3 px-4">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-1 text-sm">
                            <Mail className="h-3 w-3 text-gray-400" />
                            <span>{professional.email}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm">
                            <Phone className="h-3 w-3 text-gray-400" />
                            <span>{professional.phone}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          {professional.services.slice(0, 2).map((serviceId) => {
                            const service = getService(serviceId);
                            return (
                              <span key={serviceId} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                {service?.name || serviceId}
                              </span>
                            );
                          })}
                          {professional.services.length > 2 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                              +{professional.services.length - 2} more
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="text-sm">{professional.rating}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <DollarSign className="h-4 w-4 text-green-500" />
                            <span className="text-sm">${professional.earnings}</span>
                          </div>
                          <div className="text-xs text-gray-500">{professional.completedJobs} jobs</div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleDeleteProfessional(professional.id, professional.name)}
                          className="flex items-center space-x-1 px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span>Delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Settings className="h-5 w-5 text-blue-600" />
                <h2 className="text-xl font-semibold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent">
                  Services Management ({state.services.length})
                </h2>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {state.services.map((service) => (
                <div key={service.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-800">{service.name}</h3>
                      <p className="text-sm text-gray-600 capitalize">{service.category}</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-green-600">${service.basePrice}</span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{service.description}</p>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditService(service)}
                      className="flex items-center space-x-1 px-3 py-1 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm"
                    >
                      <Edit className="h-3 w-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteService(service.id, service.name)}
                      className="flex items-center space-x-1 px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {editingService && (
              <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
                  <div className="p-6 border-b border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-800">Edit Service</h3>
                  </div>
                  
                  <form onSubmit={handleUpdateService} className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Service Name</label>
                      <input
                        type="text"
                        required
                        value={serviceForm.name}
                        onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea
                        required
                        value={serviceForm.description}
                        onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows={3}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Base Price ($)</label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={serviceForm.basePrice}
                        onChange={(e) => setServiceForm({ ...serviceForm, basePrice: Number(e.target.value) })}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                      <select
                        required
                        value={serviceForm.category}
                        onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select Category</option>
                        <option value="cleaning">Cleaning</option>
                        <option value="repair">Repair</option>
                        <option value="outdoor">Outdoor</option>
                        <option value="renovation">Renovation</option>
                      </select>
                    </div>
                    
                    <div className="flex space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setEditingService(null)}
                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Update Service
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
            <div className="flex items-center space-x-2 mb-6">
              <Calendar className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-semibold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent">
                All Bookings ({state.bookings.length})
              </h2>
            </div>
            
            <div className="space-y-4">
              {state.bookings
                .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                .map((booking) => {
                  const service = getService(booking.serviceId);
                  const professional = getProfessional(booking.professionalId);
                  const user = getUser(booking.userId);
                  
                  return (
                    <div key={booking.id} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-800">{service?.name}</h3>
                          <p className="text-sm text-gray-600">
                            {user?.name} → {professional?.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(booking.date).toLocaleDateString()} at {booking.time}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}>
                              {booking.status}
                            </span>
                            <span className="font-medium text-green-600">${booking.amount}</span>
                          </div>
                          <select
                            value={booking.status}
                            onChange={(e) => updateBooking(booking.id, { status: e.target.value })}
                            className="text-xs border border-gray-300 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500"
                          >
                            <option value="pending">Pending</option>
                            <option value="assigned">Assigned</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="text-sm text-gray-600">
                        <p><strong>Address:</strong> {booking.address}</p>
                        {booking.notes && <p><strong>Notes:</strong> {booking.notes}</p>}
                        {booking.rating && (
                          <div className="flex items-center space-x-1 mt-2">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span>{booking.rating}/5</span>
                            {booking.review && <span>- {booking.review}</span>}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


