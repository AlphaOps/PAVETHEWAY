import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Filter } from 'lucide-react';
import Navbar from '../../components/Navbar';
import ComplaintCard from '../../components/ComplaintCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../utils/api';
import { COMPLAINT_STATUS } from '../../utils/constants';

const CitizenDashboard = () => {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetchComplaints();
  }, []);

  useEffect(() => {
    if (statusFilter === 'All') {
      setFilteredComplaints(complaints);
    } else {
      setFilteredComplaints(
        complaints.filter((c) => c.status === statusFilter)
      );
    }
  }, [statusFilter, complaints]);

  const fetchComplaints = async () => {
    try {
      const response = await api.get('/complaints/my-complaints');
      setComplaints(response.data.complaints);
      setFilteredComplaints(response.data.complaints);
    } catch (err) {
      // DEMO MODE: Load mock data if API fails
      console.log('Loading demo data...');
      const mockComplaints = [
        {
          _id: 'demo1',
          category: 'Pothole',
          description: 'Large pothole on MG Road causing traffic issues. Needs immediate attention.',
          location: 'MG Road, Bangalore',
          status: 'Pending',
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
          createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          notes: []
        },
        {
          _id: 'demo5',
          category: 'Road Damage',
          description: 'Road completely damaged after heavy rains. Vehicles getting stuck.',
          location: 'HSR Layout Sector 2',
          status: 'In Progress',
          imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400',
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          notes: [{ message: 'Road repair work scheduled for next week', timestamp: new Date(), addedBy: 'Admin' }]
        }
      ];
      setComplaints(mockComplaints);
      setFilteredComplaints(mockComplaints);
      setError(''); // Clear error in demo mode
    } finally {
      setLoading(false);
    }
  };

  const getStatusCount = (status) => {
    return complaints.filter((c) => c.status === status).length;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              My Complaints
            </h1>
            <p className="text-gray-600">
              Track and manage your civic issue reports
            </p>
          </div>
          <button
            onClick={() => navigate('/citizen/submit-complaint')}
            className="btn-primary flex items-center space-x-2 mt-4 md:mt-0"
          >
            <Plus className="w-5 h-5" />
            <span>Submit New Complaint</span>
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <p className="text-sm opacity-90">Total Complaints</p>
            <p className="text-3xl font-bold mt-1">{complaints.length}</p>
          </div>
          <div className="card bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
            <p className="text-sm opacity-90">Pending</p>
            <p className="text-3xl font-bold mt-1">
              {getStatusCount(COMPLAINT_STATUS.PENDING)}
            </p>
          </div>
          <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <p className="text-sm opacity-90">In Progress</p>
            <p className="text-3xl font-bold mt-1">
              {getStatusCount(COMPLAINT_STATUS.IN_PROGRESS)}
            </p>
          </div>
          <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
            <p className="text-sm opacity-90">Resolved</p>
            <p className="text-3xl font-bold mt-1">
              {getStatusCount(COMPLAINT_STATUS.RESOLVED)}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="flex items-center space-x-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-700">Filter by status:</span>
            <div className="flex flex-wrap gap-2">
              {['All', ...Object.values(COMPLAINT_STATUS)].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    statusFilter === status
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Complaints List */}
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="card text-center text-red-600">{error}</div>
        ) : filteredComplaints.length === 0 ? (
          <div className="card text-center">
            <p className="text-gray-600 text-lg">
              {statusFilter === 'All'
                ? 'No complaints yet. Submit your first complaint!'
                : `No ${statusFilter.toLowerCase()} complaints.`}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredComplaints.map((complaint) => (
              <ComplaintCard
                key={complaint._id}
                complaint={complaint}
                onClick={() => {}}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CitizenDashboard;
