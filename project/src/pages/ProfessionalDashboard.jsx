import React from 'react';
import { Calendar, Clock, MapPin, DollarSign, CheckCircle, Star, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

export default function ProfessionalDashboard() {
  const { state, updateBookingStatus } = useApp();
  const { state: authState } = useAuth();

  const professionalBookings = state.bookings.filter(
    booking => booking.professionalId === authState.user?.id
  );

  const currentProfessional = authState.user;

  const getService = (serviceId) => 
    state.services.find(service => service.id === serviceId);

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

  const handleAcceptBooking = (bookingId) => {
    updateBookingStatus(bookingId, 'assigned');
  };

  const handleCompleteBooking = (bookingId) => {
    if (window.confirm('Mark this service as completed?')) {
      updateBookingStatus(bookingId, 'completed');
    }
  };

  const stats = {
    pending: professionalBookings.filter(b => b.status === 'pending').length,
    assigned: professionalBookings.filter(b => b.status === 'assigned').length,
    completed: professionalBookings.filter(b => b.status === 'completed').length,
    totalEarnings: professionalBookings
      .filter(b => b.status === 'completed')
      .reduce((sum, b) => sum + b.amount, 0),
  };

  const chartData = [
    { month: 'Jan', earnings: 1200 },
    { month: 'Feb', earnings: 1800 },
    { month: 'Mar', earnings: 1500 },
    { month: 'Apr', earnings: 2200 },
    { month: 'May', earnings: 1900 },
    { month: 'Jun', earnings: stats.totalEarnings || 2400 },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent mb-2">Professional Dashboard</h1>
        <p className="bg-gradient-to-r from-gray-600 to-blue-500 bg-clip-text text-transparent">Welcome back, {currentProfessional?.name}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6 text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">{stats.pending}</div>
          <div className="text-sm text-gray-600">New Requests</div>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6 text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">{stats.assigned}</div>
          <div className="text-sm text-gray-600">Active Jobs</div>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6 text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">{stats.completed}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6 text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">${stats.totalEarnings}</div>
          <div className="text-sm text-gray-600">Total Earnings</div>
        </div>
      </div>

      {/* Professional Info */}
      <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
        <h2 className="text-xl font-semibold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent mb-4">Your Profile</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-2">
            <Star className="h-5 w-5 text-yellow-500" />
            <span className="text-gray-600">Rating: {currentProfessional?.rating}/5</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span className="text-gray-600">{currentProfessional?.completedJobs} Jobs Completed</span>
          </div>
          <div className="flex items-center space-x-2">
            <DollarSign className="h-5 w-5 text-green-500" />
            <span className="text-gray-600">${currentProfessional?.hourlyRate}/hour</span>
          </div>
        </div>
      </div>

      {/* Earnings Chart */}
      <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <TrendingUp className="h-5 w-5 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-800">Earnings Overview</h2>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value}`, 'Earnings']} />
              <Bar dataKey="earnings" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Job Requests */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Job Requests & Active Jobs</h2>
        
        {professionalBookings.length === 0 ? (
          <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-12 text-center">
            <p className="text-xl text-gray-500">No bookings yet</p>
          </div>
        ) : (
          professionalBookings
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .map((booking) => {
              const service = getService(booking.serviceId);
              const user = getUser(booking.userId);
              
              return (
                <div
                  key={booking.id}
                  className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">{service?.name}</h3>
                      <p className="text-gray-600">for {user?.name}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(booking.status)}`}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-sm">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(booking.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>{booking.time}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <DollarSign className="h-4 w-4" />
                      <span className="font-medium">${booking.amount}</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2 mb-4 text-sm">
                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                    <span className="text-gray-600">{booking.address}</span>
                  </div>

                  {booking.notes && (
                    <div className="bg-gray-50 rounded-lg p-3 mb-4">
                      <p className="text-sm text-gray-600">
                        <strong>Customer Notes:</strong> {booking.notes}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
                    <span><strong>Contact:</strong> {user?.phone}</span>
                  </div>

                  {booking.rating && booking.review && (
                    <div className="bg-yellow-50 rounded-lg p-3 mb-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-sm font-medium">Customer Rating:</span>
                        <div className="flex items-center">
                          {[...Array(booking.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">{booking.review}</p>
                    </div>
                  )}

                  <div className="flex justify-end space-x-2">
                    {booking.status === 'pending' && (
                      <button
                        onClick={() => handleAcceptBooking(booking.id)}
                        className="flex items-center space-x-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <CheckCircle className="h-4 w-4" />
                        <span>Accept Job</span>
                      </button>
                    )}
                    
                    {booking.status === 'assigned' && (
                      <button
                        onClick={() => handleCompleteBooking(booking.id)}
                        className="flex items-center space-x-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <CheckCircle className="h-4 w-4" />
                        <span>Mark Complete</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
        )}
      </div>
    </div>
  );
}


