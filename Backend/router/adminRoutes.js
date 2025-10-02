const express = require('express');
const router = express.Router();
const adminController = require('../controller/adminController');

router.get('/admin', adminController.getAdminDashboard)
router.get('/adminDashboardData', adminController.getAdminDashboardData)

router.post('/admin/signup', adminController.postSignupPage)
router.post('/admin/login', adminController.postLoginPage)
router.post('/admin/logout', adminController.postLogout)

module.exports = router;