import express from 'express';
import { verifyUser, verifyAdmin } from '../middleware/auth.js';
import upload from '../middleware/upload.js';
import {
  createComplaint,
  getUserComplaints,
  getComplaintById,
  getAllComplaints,
  updateComplaintStatus,
  getComplaintStats
} from '../controllers/complaintController.js';

const router = express.Router();

// User routes (protected)
router.post('/', verifyUser, upload.single('image'), createComplaint);
router.get('/my-complaints', verifyUser, getUserComplaints);
router.get('/:id', verifyUser, getComplaintById);

// Admin routes (protected)
router.get('/admin/all', verifyAdmin, getAllComplaints);
router.patch('/admin/:id', verifyAdmin, updateComplaintStatus);
router.get('/admin/stats/overview', verifyAdmin, getComplaintStats);

export default router;
