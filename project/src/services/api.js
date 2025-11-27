// Compatibility wrapper: re-export services from apii.js
import api from './apii.js';

export const authService = api.auth;
export const serviceService = api.service;
export const userService = api.user;
export const professionalService = api.professional;
export const bookingService = api.booking;
export const analyticsService = api.analytics;

export default api;
