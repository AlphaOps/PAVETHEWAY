import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  userEmail: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Pothole', 'Streetlight', 'Sanitation', 'Water Supply', 'Road Damage', 'Garbage Collection', 'Other']
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  imageUrl: {
    type: String
  },
  imagePublicId: {
    type: String
  },
  location: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Resolved', 'Rejected'],
    default: 'Pending'
  },
  notes: [{
    message: {
      type: String,
      required: true
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    addedBy: {
      type: String
    }
  }],
  updatedBy: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt timestamp before saving
complaintSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Complaint', complaintSchema);
