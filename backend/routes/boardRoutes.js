const express = require('express');
const boardControllers = require('../controllers/boardControllers');
const router = express.Router();

router.get('/get/:id', boardControllers.getBoard); // Send back whole board
router.post('/post/:id', boardControllers.addItem); // Add New Item
router.delete('/delete/:id', boardControllers.deleteItem); // Remove an Item
router.patch('/patch/status/:id', boardControllers.statusItem); // Change item status

module.exports = router;