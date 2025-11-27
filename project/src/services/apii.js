// Converted from TypeScript to JavaScript
// Mock types removed — this is plain JS equivalent of src/services/api.ts

// Mock data imports
import servicesData from '../data/services.json';
import usersData from '../data/users.json';
import professionalsData from '../data/professionals.json';

// In-memory storage for demo purposes
let services = servicesData;
let users = usersData;
let professionals = professionalsData;
let bookings = [];

export const BE_URL = 'http://localhost:1840/api';

export const getProfessionals = async () => {
  try {
    const res = await fetch(`${BE_URL}/professionals`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!res.ok) {
      // Backend returned non-2xx status — fallback to in-memory
      return [...professionals];
    }

    const data = await res.json();
    // If backend returned a non-empty array, use it; otherwise fallback
    if (Array.isArray(data) && data.length > 0) return data;
    return [...professionals];
  } catch (e) {
    // Network or parse error — return predefined professionals
    console.error('Error fetching professionals from backend:', e);
    return [...professionals];
  }
};

export const getUsers = async () => {
  const res = await fetch(`${BE_URL}/users`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json(); // Parse the response to JSON
  return data; // Returns the users list
};

export const getServices = async () => {
  try {
    const res = await fetch(`${BE_URL}/services`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!res.ok) {
      // Backend returned non-2xx status — fallback to in-memory
      return [...services];
    }

    const data = await res.json();
    // If backend returned a non-empty array, use it; otherwise fallback
    if (Array.isArray(data) && data.length > 0) return data;
    return [...services];
  } catch (e) {
    console.error('Error fetching services from backend:', e);
    return [...services];
  }
};

// Mock user data for authentication
const mockAuthUsers = await getUsers();

// Initialize bookings from localStorage
const initializeBookings = () => {
  try {
    const savedBookings = localStorage.getItem('bookings');
    if (savedBookings) {
      bookings = JSON.parse(savedBookings);
    }
  } catch (e) {
    // ignore JSON errors
  }
};

// Save bookings to localStorage
const saveBookings = () => {
  try {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  } catch (e) {
    // ignore
  }
};

// Initialize data
initializeBookings();

// Utility function to simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Authentication Services
const authService = {
  async login(email, password, role) {
    await delay(1000); // Simulate API call
    console.log(mockAuthUsers);
    const user = mockAuthUsers.find(u => u.email === email && u.role === role);
    console.log(user);
    if (user && password === user.password) {
      try { localStorage.setItem('authUser', JSON.stringify(user)); } catch (e) { }
      return user;
    }
    return null;
  },

  async signup(email, password, name, phone, address, role) {
    await delay(1000);
    console.log("role :: came with signup", role);
    const existingUser = mockAuthUsers.find(u => u.email === email);
    if (existingUser) return null;

    const newUser = {
      id: `user_${Date.now()}`,
      email,
      name,
      role,
      phone,
      address,
    };

    mockAuthUsers.push(newUser);

    const newUserData = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone || '',
      address: newUser.address || '',
    };
    users.push(newUserData);
    const newU = {
      "name": name,
      "email": email,
      "phone": phone,
      "password": password,
      "address": address,
      "role": role
    }

    console.log("New User Data:", newU);

    // attempt to POST to localhost:1840/api/users with required fields
    try {
      await fetch(`${BE_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newU)
      });
    } catch (e) {
      // ignore any network errors
    }

    try { localStorage.setItem('authUser', JSON.stringify(newUser)); } catch (e) { }
    return newUser;
  },

  logout() {
    try { localStorage.removeItem('authUser'); } catch (e) { }
  },

  getCurrentUser() {
    try {
      const savedUser = localStorage.getItem('authUser');
      if (savedUser) return JSON.parse(savedUser);
    } catch (e) {
      try { localStorage.removeItem('authUser'); } catch (err) { }
    }
    return null;
  }
};

// Service Management
const serviceService = {
  async getAllServices() {
    const data = await getServices();
    return data;
  },

  async createService(serviceData) {
    await delay(500);
    try {
      await fetch(`${BE_URL}/services`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(serviceData)
      });
    } catch (e) {
      // ignore any network errors
    }

    const newService = { ...serviceData, id: `service_${Date.now()}` };
    services.push(newService);
    return newService;
  },

  async updateService(id, serviceData) {
    await delay(500);
    const index = services.findIndex(s => s.id === id);
    if (index !== -1) {
      services[index] = { ...services[index], ...serviceData };
      return services[index];
    }
    return null;
  },

  async deleteService(id) {
    try {
      const res = await fetch(`${BE_URL}/services/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) {
        services = services.filter(s => s.id !== id);
        return true;
      }
    } catch (e) {
      console.error("Error deleting service from backend:", e);
    }
    return false;
  },

  async getServiceById(id) {
    return services.find(s => s.id === id) || null;
  }
};

// User Management
const userService = {
  async getAllUsers() {
    try {
      const res = await fetch(`${BE_URL}/users`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      return data;
    } catch (e) {
      console.error("Error fetching users from backend:", e);
      return [...users]; // Fallback to in-memory users if backend fetch fails
    }
  },

  async createUser(userData) {
    try {
      const res = await fetch(`${BE_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const newUser = await res.json();
      users.push(newUser); // Update in-memory data
      return newUser;
    } catch (e) {
      console.error("Error creating user on backend:", e);
      const newUser = { ...userData, id: `user_${Date.now()}` }; // Fallback to in-memory creation
      users.push(newUser);
      return newUser;
    }
  },

  async updateUser(id, userData) {
    await delay(500);
    try {
      const res = await fetch(`${BE_URL}/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const updatedUser = await res.json();
      const index = users.findIndex(u => u.id === id);
      if (index !== -1) {
        users[index] = updatedUser; // Update in-memory data
      }
      return updatedUser;
    } catch (e) {
      console.error("Error updating user on backend:", e);
      const index = users.findIndex(u => u.id === id); // Fallback to in-memory update
      if (index !== -1) {
        users[index] = { ...users[index], ...userData };
        return users[index];
      }
      return null;
    }
  },

  async deleteUser(id) {
    try {
      const res = await fetch(`${BE_URL}/users/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) {
        users = users.filter(u => u.id !== id); // Update in-memory data
        return true;
      }
    } catch (e) {
      console.error("Error deleting user from backend:", e);
    }
    return false;
  },

  async getUserById(id) { // This method remains in-memory as per instruction
    await delay(200);
    return users.find(u => u.id === id) || null;
  }
};

// Professional Management
const professionalService = {
  async getAllProfessionals() {
    await delay(300);
    try {
      const res = await fetch(`${BE_URL}/professionals`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      if (!res.ok) {
        return [...professionals];
      }

      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) return data;
      return [...professionals];
    } catch (e) {
      console.error("Error fetching professionals from backend:", e);
      // Fallback to in-memory professionals if backend fetch fails
    }
    return [...professionals];
  },

  async getProfessionalById(id) {
    try {
      const res = await fetch(`${BE_URL}/professionals/${id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!res.ok) {
        return professionals.find(p => p.id === id) || null;
      }

      const data = await res.json();
      if (data) return data;
      return professionals.find(p => p.id === id) || null;
    } catch (e) {
      console.error("Error fetching professional from backend:", e);
      return professionals.find(p => p.id === id) || null; // Fallback to in-memory
    }
  },

  async createProfessional(professionalData) {
    await delay(500);
    const newProfessional = { ...professionalData, id: `pro_${Date.now()}` };
    professionals.push(newProfessional);
    return newProfessional;
  },

  async updateProfessional(id, professionalData) {
    await delay(500);
    const index = professionals.findIndex(p => p.id === id);
    if (index !== -1) {
      professionals[index] = { ...professionals[index], ...professionalData };
      return professionals[index];
    }
    return null;
  },

  async deleteProfessional(id) {
    try {
      const res = await fetch(`${BE_URL}/professionals/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) {
        professionals = professionals.filter(p => p.id !== id); // Update in-memory data
        return true;
      }
    } catch (e) {
      console.error("Error deleting professional from backend:", e);
    }
    return false;

  },

  async getProfessionalsByService(serviceId) {
    const allProfessionals = await this.getAllProfessionals(); // Use the existing getAllProfessionals method which falls back
    return allProfessionals.filter(p => p.services && p.services.includes(serviceId));
  },

  async updateProfessionalEarnings(id, amount) {
    const index = professionals.findIndex(p => p.id === id);
    if (index !== -1) {
      professionals[index].earnings = (professionals[index].earnings || 0) + amount;
      return professionals[index];
    }
    return null;
  }
};

// Booking Management
const bookingService = {
  async getAllBookings() {
    await delay(300);
    try {
      const res = await fetch(`${BE_URL}/bookings`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      return data;
    } catch (e) {
      console.error("Error fetching bookings from backend:", e);
      // Fallback to in-memory bookings if backend fetch fails
    }

    return [...bookings];
  },

  async createBooking(bookingData) {
    await delay(500);
    try {
      const res = await fetch(`${BE_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });
      const newBooking = await res.json();
      bookings.push(newBooking);
      saveBookings();
      return newBooking;
    } catch (e) {
      console.error("Error creating booking on backend:", e);
      // Fallback to in-memory creation if backend call fails
      const newBooking = { ...bookingData, id: `booking_${Date.now()}`, createdAt: new Date().toISOString() };
      bookings.push(newBooking);
      saveBookings();
      return newBooking;
    }
  },


  async updateBooking(id, bookingData) {
    try {
      const res = await fetch(`${BE_URL}/bookings/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });
      const updatedBooking = await res.json();
      const index = bookings.findIndex(b => b.id === id);
      if (index !== -1) {
        const prevStatus = bookings[index].status;
        bookings[index] = updatedBooking; // Update in-memory data with the response from the backend
        saveBookings();

        // Update professional earnings if booking is completed
        if (updatedBooking.status === 'completed' && prevStatus !== 'completed') {
          await professionalService.updateProfessionalEarnings(updatedBooking.professionalId, updatedBooking.amount || 0);
        }
      }
      return updatedBooking;
    } catch (e) {
      console.error("Error updating booking on backend:", e);
      // Fallback to in-memory update if backend call fails
      const index = bookings.findIndex(b => b.id === id);
      if (index !== -1) {
        const prevStatus = bookings[index].status;
        bookings[index] = { ...bookings[index], ...bookingData };
        saveBookings();

        // Update professional earnings if booking is completed
        if (bookingData.status === 'completed' && prevStatus !== 'completed') {
          await professionalService.updateProfessionalEarnings(bookings[index].professionalId, bookings[index].amount || 0);
        }
        return bookings[index];
      }
      return null;
    }
  },


  async deleteBooking(id) {
    try {
      const res = await fetch(`${BE_URL}/bookings/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) {
        bookings = bookings.filter(b => b.id !== id); // Update in-memory data
        saveBookings();
        return true;
      }
    } catch (e) {
      console.error("Error deleting booking from backend:", e);
    }
    return false;

  },

  async getBookingById(id) {
    await delay(200);
    return bookings.find(b => b.id === id) || null;
  },

  async getBookingsByUser(userId) {
    try {
      const res = await fetch(`${BE_URL}/bookings/user/${userId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      return data;
    } catch (e) {
      console.error("Error fetching user bookings from backend:", e);
      return bookings.filter(b => b.userId === userId); // Fallback to in-memory
    }
  },

  async getBookingsByProfessional(professionalId) {
    await delay(300);
    return bookings.filter(b => b.professionalId === professionalId);
  },

  async updateBookingStatus(id, status) {
    return this.updateBooking(id, { status });
  },

  async rateBooking(id, rating, review) {
    return this.updateBooking(id, { rating, review });
  }
};

// Analytics Service
const analyticsService = {
  async getAdminStats() {
    await delay(500);
    const completedBookings = bookings.filter(b => b.status === 'completed');
    const totalRevenue = completedBookings.reduce((sum, booking) => sum + (booking.amount || 0), 0);
    const adminCommission = totalRevenue * 0.15; // 15% commission

    return {
      totalUsers: users.length,
      totalProfessionals: professionals.length,
      totalServices: services.length,
      totalBookings: bookings.length,
      totalRevenue,
      adminCommission,
      pendingBookings: bookings.filter(b => b.status === 'pending').length,
      activeBookings: bookings.filter(b => b.status === 'assigned').length,
      completedBookings: completedBookings.length,
    };
  },

  async getMonthlyRevenue() {
    await delay(300);
    const completedBookings = bookings.filter(b => b.status === 'completed');
    const totalRevenue = completedBookings.reduce((sum, booking) => sum + (booking.amount || 0), 0);
    const adminCommission = totalRevenue * 0.15;

    return [
      { month: 'Jan', revenue: 12000, commission: 1800 },
      { month: 'Feb', revenue: 15000, commission: 2250 },
      { month: 'Mar', revenue: 18000, commission: 2700 },
      { month: 'Apr', revenue: 22000, commission: 3300 },
      { month: 'May', revenue: 19000, commission: 2850 },
      { month: 'Jun', revenue: totalRevenue, commission: adminCommission },
    ];
  },

  async getServiceCategories() {
    await delay(300);
    const categories = services.reduce((acc, service) => {
      acc[service.category] = (acc[service.category] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  },

  async getTopProfessionals() {
    await delay(300);
    return professionals
      .slice()
      .sort((a, b) => (b.earnings || 0) - (a.earnings || 0))
      .slice(0, 5)
      .map(pro => ({ name: pro.name, earnings: pro.earnings || 0, rating: pro.rating, jobs: pro.completedJobs }));
  }
};

// Export all services
export default {
  auth: authService,
  service: serviceService,
  user: userService,
  professional: professionalService,
  booking: bookingService,
  analytics: analyticsService,
};
