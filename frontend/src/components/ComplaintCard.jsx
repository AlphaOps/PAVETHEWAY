import React from 'react';
import { MapPin, Calendar, Tag } from 'lucide-react';
import { STATUS_COLORS } from '../utils/constants';

const ComplaintCard = ({ complaint, onClick }) => {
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
    <div
      onClick={onClick}
      className="card hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
    >
      <div className="flex flex-col md:flex-row gap-4">
        {complaint.imageUrl && (
          <div className="md:w-48 h-48 flex-shrink-0">
            <img
              src={complaint.imageUrl}
              alt="Complaint"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        )}
        
        <div className="flex-1">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {complaint.category}
              </h3>
              <span className={`status-badge ${STATUS_COLORS[complaint.status]}`}>
                {complaint.status}
              </span>
            </div>
          </div>
          
          <p className="text-gray-600 mb-4 line-clamp-2">
            {complaint.description}
          </p>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>{complaint.location || 'Not specified'}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(complaint.createdAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Tag className="w-4 h-4" />
              <span>ID: {complaint._id.slice(-6)}</span>
            </div>
          </div>
          
          {complaint.notes && complaint.notes.length > 0 && (
            <div className="mt-3 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-900">
                <span className="font-semibold">Latest Note:</span> {complaint.notes[complaint.notes.length - 1].message}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComplaintCard;
