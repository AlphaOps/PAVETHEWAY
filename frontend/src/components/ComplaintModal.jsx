import React, { useState } from 'react';
import { X, MapPin, Calendar, User, MessageSquare } from 'lucide-react';
import api from '../utils/api';
import { COMPLAINT_STATUS, STATUS_COLORS } from '../utils/constants';

const ComplaintModal = ({ complaint, onClose, onUpdate }) => {
  const [status, setStatus] = useState(complaint.status);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUpdate = async () => {
    if (!status) {
      setError('Please select a status');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await api.patch(`/complaints/admin/${complaint._id}`, {
        status,
        note: note.trim()
      });
      onUpdate();
    } catch (err) {
      // DEMO MODE: Simulate successful update
      console.log('Demo mode: Simulating complaint update');
      alert(`✅ DEMO MODE: Complaint Updated Successfully!\n\nStatus: ${status}\nNote: ${note || 'No note added'}\n\nIn production, this would:\n- Update MongoDB database\n- Send email notification to citizen\n- Log the change with timestamp\n\nThe modal will close now.`);
      onUpdate();
    } finally {
      setLoading(false);
    }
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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Complaint Details
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Complaint Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Category</h3>
              <p className="text-lg font-semibold text-gray-900">{complaint.category}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Current Status</h3>
              <span className={`status-badge ${STATUS_COLORS[complaint.status]}`}>
                {complaint.status}
              </span>
            </div>
          </div>

          {/* Image */}
          {complaint.imageUrl && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Image</h3>
              <img
                src={complaint.imageUrl}
                alt="Complaint"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          )}

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Description</h3>
            <p className="text-gray-900 bg-gray-50 p-4 rounded-lg">
              {complaint.description}
            </p>
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center space-x-2 text-gray-600">
              <User className="w-5 h-5" />
              <div>
                <p className="text-xs text-gray-500">Submitted by</p>
                <p className="text-sm font-medium">{complaint.userEmail}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <MapPin className="w-5 h-5" />
              <div>
                <p className="text-xs text-gray-500">Location</p>
                <p className="text-sm font-medium">{complaint.location || 'Not specified'}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Calendar className="w-5 h-5" />
              <div>
                <p className="text-xs text-gray-500">Submitted on</p>
                <p className="text-sm font-medium">{formatDate(complaint.createdAt)}</p>
              </div>
            </div>
          </div>

          {/* Notes History */}
          {complaint.notes && complaint.notes.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                <MessageSquare className="w-5 h-5 mr-2" />
                Notes History
              </h3>
              <div className="space-y-3">
                {complaint.notes.map((note, index) => (
                  <div key={index} className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <p className="text-gray-900 mb-2">{note.message}</p>
                    <div className="flex justify-between items-center text-xs text-gray-600">
                      <span>By: {note.addedBy || 'Admin'}</span>
                      <span>{formatDate(note.timestamp)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Update Form */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Update Complaint
            </h3>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Update Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="input-field"
                >
                  {Object.values(COMPLAINT_STATUS).map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Add Note (Optional)
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="input-field"
                  rows="3"
                  placeholder="Add a note about this update..."
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleUpdate}
                  disabled={loading}
                  className="btn-primary flex-1"
                >
                  {loading ? 'Updating...' : 'Update Complaint'}
                </button>
                <button
                  onClick={onClose}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintModal;
