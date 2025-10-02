const express = require('express');
const router = express.Router();
const userController = require('../controller/userController')

router.get('/signup', userController.getSignupPage)
router.post('/signup', userController.postSignupPage)

router.get('/login', userController.getLoginPage)
router.post('/login', userController.postLoginPage)

router.post('/logout', userController.postLogout)

module.exports = router;