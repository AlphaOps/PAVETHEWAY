import React, { useState, useEffect } from 'react';
import { Filter, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import Navbar from '../../components/Navbar';
import LoadingSpinner from '../../components/LoadingSpinner';
import ComplaintModal from '../../components/ComplaintModal';
import api from '../../utils/api';
import { COMPLAINT_STATUS, COMPLAINT_CATEGORIES, STATUS_COLORS } from '../../utils/constants';

const AdminDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [statusFilter, categoryFilter, complaints]);

  const fetchData = async () => {
    try {
      const [complaintsRes, statsRes] = await Promise.all([
        api.get('/complaints/admin/all'),
        api.get('/complaints/admin/stats/overview')
      ]);
      setComplaints(complaintsRes.data.complaints);
      setFilteredComplaints(complaintsRes.data.complaints);
      setStats(statsRes.data);
    } catch (err) {
      // DEMO MODE: Load mock data
      console.log('Loading admin demo data...');
      const mockComplaints = [
        {
          _id: 'demo1',
          category: 'Pothole',
          description: 'Large pothole on MG Road causing traffic issues. Needs immediate attention.',
          location: 'MG Road, Bangalore',
          status: 'Pending',
          userEmail: 'citizen1@example.com',
          imageUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          notes: []
        },
        {
          _id: 'demo2',
          category: 'Streetlight',
          description: 'Street lights not working in residential area. Safety concern for residents.',
          location: 'Koramangala 5th Block',
          status: 'In Progress',
          userEmail: 'citizen2@example.com',
          imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400',
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          notes: [{ message: 'Maintenance team has been assigned', timestamp: new Date(), addedBy: 'Admin' }]
        },
        {
          _id: 'demo3',
          category: 'Garbage Collection',
          description: 'Garbage not collected for 3 days. Overflowing bins causing health hazard.',
          location: 'Indiranagar 2nd Stage',
          status: 'Resolved',
          userEmail: 'citizen3@example.com',
          imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400',
          createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
          notes: [
            { message: 'Issue acknowledged', timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), addedBy: 'Admin' },
            { message: 'Garbage collected and area cleaned', timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), addedBy: 'Admin' }
          ]
        },
        {
          _id: 'demo4',
          category: 'Water Supply',
          description: 'No water supply since morning. Entire street affected.',
          location: 'Whitefield Main Road',
          status: 'Pending',
          userEmail: 'citizen4@example.com',
          createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          notes: []
        },
        {
          _id: 'demo5',
          category: 'Road Damage',
          description: 'Road completely damaged after heavy rains. Vehicles getting stuck.',
          location: 'HSR Layout Sector 2',
          status: 'In Progress',
          userEmail: 'citizen5@example.com',
          imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400',
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          notes: [{ message: 'Road repair work scheduled for next week', timestamp: new Date(), addedBy: 'Admin' }]
        },
        {
          _id: 'demo6',
          category: 'Sanitation',
          description: 'Public toilet not maintained. Very unhygienic conditions.',
          location: 'Jayanagar 4th Block',
          status: 'Rejected',
          userEmail: 'citizen6@example.com',
          createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
          notes: [{ message: 'This is a private property issue. Please contact building management.', timestamp: new Date(), addedBy: 'Admin' }]
        }
      ];
      
      const mockStats = {
        total: 6,
        pending: 2,
        inProgress: 2,
        resolved: 1,
        rejected: 1
      };
      
      setComplaints(mockComplaints);
      setFilteredComplaints(mockComplaints);
      setStats(mockStats);
      setError('');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...complaints];

    if (statusFilter !== 'All') {
      filtered = filtered.filter((c) => c.status === statusFilter);
    }

    if (categoryFilter !== 'All') {
      filtered = filtered.filter((c) => c.category === categoryFilter);
    }

    setFilteredComplaints(filtered);
  };

  const handleComplaintClick = (complaint) => {
    setSelectedComplaint(complaint);
    setShowModal(true);
  };

  const handleComplaintUpdate = () => {
    fetchData();
    setShowModal(false);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">
            Manage and resolve civic issue complaints
          </p>
        </div>

        {/* Statistics */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
            <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Total</p>
                  <p className="text-3xl font-bold mt-1">{stats.total}</p>
                </div>
                <TrendingUp className="w-10 h-10 opacity-80" />
              </div>
            </div>
            <div className="card bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Pending</p>
                  <p className="text-3xl font-bold mt-1">{stats.pending}</p>
                </div>
                <Clock className="w-10 h-10 opacity-80" />
              </div>
            </div>
            <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">In Progress</p>
                  <p className="text-3xl font-bold mt-1">{stats.inProgress}</p>
                </div>
                <Clock className="w-10 h-10 opacity-80" />
              </div>
            </div>
            <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Resolved</p>
                  <p className="text-3xl font-bold mt-1">{stats.resolved}</p>
                </div>
                <CheckCircle className="w-10 h-10 opacity-80" />
              </div>
            </div>
            <div className="card bg-gradient-to-br from-red-500 to-red-600 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Rejected</p>
                  <p className="text-3xl font-bold mt-1">{stats.rejected}</p>
                </div>
                <XCircle className="w-10 h-10 opacity-80" />
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:space-x-6 space-y-4 md:space-y-0">
            <div className="flex items-center space-x-3">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="font-medium text-gray-700">Filters:</span>
            </div>
            
            <div className="flex-1">
              <label className="text-sm text-gray-600 mb-1 block">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="input-field"
              >
                <option value="All">All Statuses</option>
                {Object.values(COMPLAINT_STATUS).map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label className="text-sm text-gray-600 mb-1 block">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="input-field"
              >
                <option value="All">All Categories</option>
                {COMPLAINT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Complaints Table */}
        {error ? (
          <div className="card text-center text-red-600">{error}</div>
        ) : filteredComplaints.length === 0 ? (
          <div className="card text-center text-gray-600">
            No complaints found matching the filters.
          </div>
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Description</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">User</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredComplaints.map((complaint) => (
                  <tr
                    key={complaint._id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {complaint._id.slice(-6)}
                    </td>
                    <td className="py-3 px-4 text-sm font-medium text-gray-900">
                      {complaint.category}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 max-w-xs truncate">
                      {complaint.description}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {complaint.userEmail}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`status-badge ${STATUS_COLORS[complaint.status]}`}>
                        {complaint.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {formatDate(complaint.createdAt)}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleComplaintClick(complaint)}
                        className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Complaint Modal */}
      {showModal && selectedComplaint && (
        <ComplaintModal
          complaint={selectedComplaint}
          onClose={() => setShowModal(false)}
          onUpdate={handleComplaintUpdate}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
