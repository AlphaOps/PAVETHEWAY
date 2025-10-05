import express from 'express';
import { requestOTP, verifyOTPAndLogin, adminLogin } from '../controllers/authController.js';

const router = express.Router();

// User authentication routes
router.post('/user/request-otp', requestOTP);
router.post('/user/verify-otp', verifyOTPAndLogin);

// Admin authentication route
router.post('/admin/login', adminLogin);

export default router;
