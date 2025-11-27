import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useAuth } from './AuthContext';
import apiService from '../services/api';

const initialState = {
  services: [],
  users: [],
  professionals: [],
  bookings: [],
  searchTerm: '',
  selectedCategory: 'all',
};

const AppContext = createContext(null);

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_SERVICES':
      return { ...state, services: action.payload };
    case 'SET_USERS':
      return { ...state, users: action.payload };
    case 'SET_PROFESSIONALS':
      return { ...state, professionals: action.payload };
    case 'SET_BOOKINGS':
      return { ...state, bookings: action.payload };
    case 'ADD_BOOKING':
      return { ...state, bookings: [...state.bookings, action.payload] };
    case 'UPDATE_BOOKING':
      return {
        ...state,
        bookings: state.bookings.map(booking =>
          booking.id === action.payload.id ? action.payload : booking
        ),
      };
    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload };
    case 'SET_SELECTED_CATEGORY':
      return { ...state, selectedCategory: action.payload };
    case 'UPDATE_PROFESSIONAL_EARNINGS':
      return {
        ...state,
        professionals: state.professionals.map(pro =>
          pro.id === action.payload.professionalId
            ? { ...pro, earnings: pro.earnings + action.payload.amount }
            : pro
        ),
      };
    case 'DELETE_USER':
      return {
        ...state,
        users: state.users.filter(user => user.id !== action.payload),
      };
    case 'DELETE_PROFESSIONAL':
      return {
        ...state,
        professionals: state.professionals.filter(pro => pro.id !== action.payload),
      };
    case 'DELETE_SERVICE':
      return {
        ...state,
        services: state.services.filter(service => service.id !== action.payload),
      };
    case 'UPDATE_SERVICE':
      return {
        ...state,
        services: state.services.map(service =>
          service.id === action.payload.id ? action.payload : service
        ),
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const { state: authState } = useAuth();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [servicesData, usersData, professionalsData, bookingsData] = await Promise.all([
          apiService.service.getAllServices(),
          apiService.user.getAllUsers(),
          apiService.professional.getAllProfessionals(),
          apiService.booking.getAllBookings(),
        ]);
        
        dispatch({ type: 'SET_SERVICES', payload: servicesData });
        dispatch({ type: 'SET_USERS', payload: usersData });
        dispatch({ type: 'SET_PROFESSIONALS', payload: professionalsData });
        dispatch({ type: 'SET_BOOKINGS', payload: bookingsData });
      } catch (error) {
        console.error('Failed to load initial data:', error);
      }
    };
    
    loadData();
  }, []);

  const addBooking = async (bookingData) => {
    try {
      const booking = await apiService.booking.createBooking(bookingData);
      dispatch({ type: 'ADD_BOOKING', payload: booking });
    } catch (error) {
      console.error('Failed to create booking:', error);
    }
  };

  const updateBookingStatus = async (bookingId, status) => {
    try {
      const updatedBooking = await apiService.booking.updateBookingStatus(bookingId, status);
      if (updatedBooking) {
        dispatch({ type: 'UPDATE_BOOKING', payload: updatedBooking });
        if (status === 'completed') {
          const professionalsData = await apiService.professional.getAllProfessionals();
          dispatch({ type: 'SET_PROFESSIONALS', payload: professionalsData });
        }
      }
    } catch (error) {
      console.error('Failed to update booking status:', error);
    }
  };

  const rateBooking = async (bookingId, rating, review) => {
    try {
      const updatedBooking = await apiService.booking.rateBooking(bookingId, rating, review);
      if (updatedBooking) {
        dispatch({ type: 'UPDATE_BOOKING', payload: updatedBooking });
      }
    } catch (error) {
      console.error('Failed to rate booking:', error);
    }
  };

  const deleteUser = async (userId) => {
    try {
      const success = await apiService.user.deleteUser(userId);
      if (success) {
        dispatch({ type: 'DELETE_USER', payload: userId });
      }
    } catch (error) {
      console.error('Failed to delete user:', error);
    }
  };

  const deleteProfessional = async (professionalId) => {
    try {
      const success = await apiService.professional.deleteProfessional(professionalId);
      if (success) {
        dispatch({ type: 'DELETE_PROFESSIONAL', payload: professionalId });
      }
    } catch (error) {
      console.error('Failed to delete professional:', error);
    }
  };

  const deleteService = async (serviceId) => {
    try {
      const success = await apiService.service.deleteService(serviceId);
      if (success) {
        dispatch({ type: 'DELETE_SERVICE', payload: serviceId });
      }
    } catch (error) {
      console.error('Failed to delete service:', error);
    }
  };

  const updateService = async (service) => {
    try {
      const updatedService = await apiService.service.updateService(service.id, service);
      if (updatedService) {
        dispatch({ type: 'UPDATE_SERVICE', payload: updatedService });
      }
    } catch (error) {
      console.error('Failed to update service:', error);
    }
  };

  const updateBooking = async (bookingId, bookingData) => {
    try {
      const updatedBooking = await apiService.booking.updateBooking(bookingId, bookingData);
      if (updatedBooking) {
        dispatch({ type: 'UPDATE_BOOKING', payload: updatedBooking });
      }
    } catch (error) {
      console.error('Failed to update booking:', error);
    }
  };

  return (
    <AppContext.Provider value={{
      state,
      dispatch,
      addBooking,
      updateBookingStatus,
      rateBooking,
      deleteUser,
      deleteProfessional,
      deleteService,
      updateService,
      updateBooking,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}


