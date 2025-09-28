import express from 'express';
import { 
    startVerification, 
    uploadAadhaarCard, 
    uploadPanCard, 
    uploadIdentityPhoto,
    submitEmergencyContact,
    getVerificationStatus,
    adminReviewVerification,
    getPendingVerifications
} from '../controllers/verification.controller.js';
import { verifyToken } from '../utils/verifyUser.js';

const router = express.Router();

// Guide verification routes
router.post('/start', verifyToken, startVerification);
router.post('/aadhaar', verifyToken, uploadAadhaarCard);
router.post('/pan', verifyToken, uploadPanCard);
router.post('/identity-photo', verifyToken, uploadIdentityPhoto);
router.post('/emergency-contact', verifyToken, submitEmergencyContact);
router.get('/status', verifyToken, getVerificationStatus);

// Admin routes
router.post('/admin/review/:userId', verifyToken, adminReviewVerification);
router.get('/admin/pending', verifyToken, getPendingVerifications);

export default router;