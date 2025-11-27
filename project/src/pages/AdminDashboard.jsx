import React, { useMemo, useEffect, useState } from 'react';
import { Users, Briefcase, Settings, Calendar, DollarSign, TrendingUp, Star, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import AdminTabs from '../components/AdminTabs';
import apiService from '../services/api';

export default function AdminDashboard() {
  const { state } = useApp();
  const { state: authState } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [adminStats, setAdminStats] = useState({
    totalUsers: 0,
    totalProfessionals: 0,
    totalServices: 0,
    totalBookings: 0,
    totalRevenue: 0,
    adminCommission: 0,
    pendingBookings: 0,
    activeBookings: 0,
    completedBookings: 0,
  });
  const [monthlyData, setMonthlyData] = useState([]);
  const [serviceCategories, setServiceCategories] = useState([]);
  const [topProfessionals, setTopProfessionals] = useState([]);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const [stats, monthly, categories, topPros] = await Promise.all([
          apiService.analytics.getAdminStats(),
          apiService.analytics.getMonthlyRevenue(),
          apiService.analytics.getServiceCategories(),
          apiService.analytics.getTopProfessionals(),
        ]);
        
        setAdminStats(stats);
        setMonthlyData(monthly);
        setServiceCategories(categories);
        setTopProfessionals(topPros);
      } catch (error) {
        console.error('Failed to load analytics:', error);
      }
    };
    
    if (activeTab === 'overview') {
      loadAnalytics();
    }
  }, [activeTab]);

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const getService = (serviceId) => 
    state.services.find(service => service.id === serviceId);

  const getProfessional = (professionalId) =>
    state.professionals.find(pro => pro.id === professionalId);

  const getUser = (userId) =>
    state.users.find(user => user.id === userId);

  if (activeTab !== 'overview') {
    return (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent mb-2">Admin Dashboard</h1>
          <p className="bg-gradient-to-r from-gray-600 to-blue-500 bg-clip-text text-transparent">Welcome back, {authState.user?.name}</p>
        </div>
        
        <AdminTabs activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent mb-2">Admin Dashboard</h1>
        <p className="bg-gradient-to-r from-gray-600 to-blue-500 bg-clip-text text-transparent">Welcome back, {authState.user?.name}</p>
      </div>

      <AdminTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">{adminStats.totalUsers}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Professionals</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">{adminStats.totalProfessionals}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <Briefcase className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Bookings</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">{adminStats.totalBookings}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Commission Earned</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">${adminStats.adminCommission.toFixed(0)}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-800">Monthly Revenue & Commission</h2>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value, name) => [`$${value}`, name === 'revenue' ? 'Total Revenue' : 'Commission']} />
                <Bar dataKey="revenue" fill="#3B82F6" name="revenue" />
                <Bar dataKey="commission" fill="#10B981" name="commission" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Settings className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-800">Service Categories</h2>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={serviceCategories}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {serviceCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Booking Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6 text-center">
          <div className="p-3 bg-yellow-100 rounded-full w-fit mx-auto mb-4">
            <Activity className="h-6 w-6 text-yellow-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Pending Bookings</h3>
          <p className="text-3xl font-bold text-yellow-600">{adminStats.pendingBookings}</p>
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6 text-center">
          <div className="p-3 bg-blue-100 rounded-full w-fit mx-auto mb-4">
            <Activity className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Active Jobs</h3>
          <p className="text-3xl font-bold text-blue-600">{adminStats.activeBookings}</p>
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6 text-center">
          <div className="p-3 bg-green-100 rounded-full w-fit mx-auto mb-4">
            <Activity className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Completed Jobs</h3>
          <p className="text-3xl font-bold text-green-600">{adminStats.completedBookings}</p>
        </div>
      </div>

      {/* Top Professionals */}
      <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Star className="h-5 w-5 text-yellow-500" />
          <h2 className="text-xl font-semibold text-gray-800">Top Performing Professionals</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Name</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Earnings</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Rating</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Jobs Completed</th>
              </tr>
            </thead>
            <tbody>
              {topProfessionals.map((pro, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4">{pro.name}</td>
                  <td className="py-3 px-4 font-medium text-green-600">${pro.earnings}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span>{pro.rating}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">{pro.jobs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Recent Bookings</h2>
        <div className="space-y-4">
          {state.bookings
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 10)
            .map((booking) => {
              const service = getService(booking.serviceId);
              const professional = getProfessional(booking.professionalId);
              const user = getUser(booking.userId);
              
              return (
                <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4">
                      <div>
                        <p className="font-medium text-gray-800">{service?.name}</p>
                        <p className="text-sm text-gray-600">
                          {user?.name} → {professional?.name}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-800">${booking.amount}</p>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      booking.status === 'completed' ? 'bg-green-100 text-green-800' :
                      booking.status === 'assigned' ? 'bg-blue-100 text-blue-800' :
                      booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}


