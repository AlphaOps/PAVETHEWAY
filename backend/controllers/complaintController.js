import Complaint from '../models/Complaint.js';
import cloudinary from '../config/cloudinary.js';
import { sendStatusUpdateEmail } from '../utils/sendEmail.js';

// User: Create a new complaint
export const createComplaint = async (req, res) => {
  try {
    const { category, description, location } = req.body;
    const userId = req.user.userId;
    const userEmail = req.user.email;

    if (!category || !description) {
      return res.status(400).json({ message: 'Category and description are required' });
    }

    let imageUrl = null;
    let imagePublicId = null;

    // Upload image to Cloudinary if provided
    if (req.file) {
      try {
        const result = await new Promise((resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            {
              folder: 'civic-complaints',
              resource_type: 'image'
            },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          );
          uploadStream.end(req.file.buffer);
        });

        imageUrl = result.secure_url;
        imagePublicId = result.public_id;
      } catch (uploadError) {
        console.error('Cloudinary upload error:', uploadError);
        return res.status(500).json({ message: 'Failed to upload image' });
      }
    }

    // Create complaint
    const complaint = new Complaint({
      userId,
      userEmail,
      category,
      description,
      imageUrl,
      imagePublicId,
      location: location || 'Not specified',
      status: 'Pending'
    });

    await complaint.save();

    res.status(201).json({
      message: 'Complaint submitted successfully',
      complaint
    });
  } catch (error) {
    console.error('Create Complaint Error:', error);
    res.status(500).json({ message: 'Failed to submit complaint' });
  }
};

// User: Get all complaints for logged-in user
export const getUserComplaints = async (req, res) => {
  try {
    const userId = req.user.userId;

    const complaints = await Complaint.find({ userId })
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: complaints.length,
      complaints
    });
  } catch (error) {
    console.error('Get User Complaints Error:', error);
    res.status(500).json({ message: 'Failed to fetch complaints' });
  }
};

// User: Get single complaint by ID
export const getComplaintById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const complaint = await Complaint.findOne({ _id: id, userId });

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    res.status(200).json({ complaint });
  } catch (error) {
    console.error('Get Complaint Error:', error);
    res.status(500).json({ message: 'Failed to fetch complaint' });
  }
};

// Admin: Get all complaints with optional filters
export const getAllComplaints = async (req, res) => {
  try {
    const { status, category } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (category) filter.category = category;

    const complaints = await Complaint.find(filter)
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: complaints.length,
      complaints
    });
  } catch (error) {
    console.error('Get All Complaints Error:', error);
    res.status(500).json({ message: 'Failed to fetch complaints' });
  }
};

// Admin: Update complaint status
export const updateComplaintStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, note } = req.body;
    const adminUsername = req.admin.username;

    if (!status) {
      return res.status(400).json({ message: 'Status is required' });
    }

    const validStatuses = ['Pending', 'In Progress', 'Resolved', 'Rejected'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    // Update complaint
    complaint.status = status;
    complaint.updatedBy = adminUsername;
    complaint.updatedAt = Date.now();
    
    // Add note if provided
    if (note && note.trim()) {
      complaint.notes.push({
        message: note,
        timestamp: new Date(),
        addedBy: adminUsername
      });
    }

    await complaint.save();

    // Send email notification to user
    try {
      await sendStatusUpdateEmail(complaint.userEmail, complaint._id, status);
    } catch (emailError) {
      console.error('Failed to send email notification:', emailError);
    }

    res.status(200).json({
      message: 'Complaint updated successfully',
      complaint
    });
  } catch (error) {
    console.error('Update Complaint Error:', error);
    res.status(500).json({ message: 'Failed to update complaint' });
  }
};

// Admin: Get complaint statistics
export const getComplaintStats = async (req, res) => {
  try {
    const totalComplaints = await Complaint.countDocuments();
    const pendingComplaints = await Complaint.countDocuments({ status: 'Pending' });
    const inProgressComplaints = await Complaint.countDocuments({ status: 'In Progress' });
    const resolvedComplaints = await Complaint.countDocuments({ status: 'Resolved' });
    const rejectedComplaints = await Complaint.countDocuments({ status: 'Rejected' });

    // Get complaints by category
    const complaintsByCategory = await Complaint.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    res.status(200).json({
      total: totalComplaints,
      pending: pendingComplaints,
      inProgress: inProgressComplaints,
      resolved: resolvedComplaints,
      rejected: rejectedComplaints,
      byCategory: complaintsByCategory
    });
  } catch (error) {
    console.error('Get Stats Error:', error);
    res.status(500).json({ message: 'Failed to fetch statistics' });
  }
};
