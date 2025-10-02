const express = require('express');
const router = express.Router();
const cartController = require('../controller/cartController')

router.get('/cart/:userId', cartController.getCartPage)

router.post('/addToCart/:userId', cartController.addToCart)
router.delete('/cart/:userId/delete/:productId', cartController.deleteFromCart)

router.put('/cart/:userId/update/:productId', cartController.updateCartItem)

module.exports = router;