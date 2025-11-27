import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Star, X, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import RatingModal from '../components/RatingModal';

export default function UserDashboard() {
  const { state, updateBookingStatus, rateBooking } = useApp();
  const { state: authState } = useAuth();
  const [ratingModal, setRatingModal] = useState({
    isOpen: false,
    bookingId: '',
    professionalName: '',
  });

  const userBookings = state.bookings.filter(
    booking => booking.userId === authState.user?.id
  );

  const getService = (serviceId) => 
    state.services.find(service => service.id === serviceId);

  const getProfessional = (professionalId) =>
    state.professionals.find(pro => pro.id === professionalId);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'assigned': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      updateBookingStatus(bookingId, 'cancelled');
    }
  };

  const handleRateService = (bookingId, professionalName) => {
    setRatingModal({
      isOpen: true,
      bookingId,
      professionalName,
    });
  };

  const handleSubmitRating = (rating, review) => {
    rateBooking(ratingModal.bookingId, rating, review);
  };

  const bookingsByStatus = {
    pending: userBookings.filter(b => b.status === 'pending'),
    assigned: userBookings.filter(b => b.status === 'assigned'),
    completed: userBookings.filter(b => b.status === 'completed'),
    cancelled: userBookings.filter(b => b.status === 'cancelled'),
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent mb-2">My Bookings</h1>
        <p className="bg-gradient-to-r from-gray-600 to-blue-500 bg-clip-text text-transparent">Manage your service bookings and track their progress</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6 text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">{bookingsByStatus.pending.length}</div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6 text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">{bookingsByStatus.assigned.length}</div>
          <div className="text-sm text-gray-600">In Progress</div>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6 text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">{bookingsByStatus.completed.length}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6 text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">{bookingsByStatus.cancelled.length}</div>
          <div className="text-sm text-gray-600">Cancelled</div>
        </div>
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {userBookings.length === 0 ? (
          <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-12 text-center">
            <p className="text-xl text-gray-500 mb-4">No bookings yet</p>
            <a
              href="/"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Browse Services
            </a>
          </div>
        ) : (
          userBookings
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .map((booking) => {
              const service = getService(booking.serviceId);
              const professional = getProfessional(booking.professionalId);
              
              return (
                <div
                  key={booking.id}
                  className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">{service?.name}</h3>
                      <p className="text-gray-600">with {professional?.name}</p>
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
                        <strong>Notes:</strong> {booking.notes}
                      </p>
                    </div>
                  )}

                  {booking.rating && (
                    <div className="bg-yellow-50 rounded-lg p-3 mb-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-sm font-medium">Your Rating:</span>
                        <div className="flex items-center">
                          {[...Array(booking.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                          ))}
                        </div>
                      </div>
                      {booking.review && (
                        <p className="text-sm text-gray-600">{booking.review}</p>
                      )}
                    </div>
                  )}

                  <div className="flex justify-end space-x-2">
                    {booking.status === 'pending' && (
                      <button
                        onClick={() => handleCancelBooking(booking.id)}
                        className="flex items-center space-x-1 px-4 py-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <X className="h-4 w-4" />
                        <span>Cancel</span>
                      </button>
                    )}
                    
                    {booking.status === 'completed' && !booking.rating && (
                      <button
                        onClick={() => handleRateService(booking.id, professional?.name || '')}
                        className="flex items-center space-x-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Star className="h-4 w-4" />
                        <span>Rate Service</span>
                      </button>
                    )}

                    {booking.status === 'completed' && booking.rating && (
                      <div className="flex items-center space-x-1 text-green-600">
                        <CheckCircle className="h-4 w-4" />
                        <span className="text-sm">Rated</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
        )}
      </div>

      <RatingModal
        isOpen={ratingModal.isOpen}
        onClose={() => setRatingModal(prev => ({ ...prev, isOpen: false }))}
        onSubmit={handleSubmitRating}
        professionalName={ratingModal.professionalName}
      />
    </div>
  );
}


