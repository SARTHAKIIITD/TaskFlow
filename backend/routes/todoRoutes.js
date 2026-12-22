const express = require('express');
const router = express.Router();
const todoControllers = require('../controllers/todoControllers');

router.post('/insert/:id', todoControllers.addItem);
router.get('/get/:id', todoControllers.getList);
router.delete('/delete/:id', todoControllers.deleteItem); // Delete item
router.patch('/patch/:id', todoControllers.checkItem); // Checkbox
router.patch('/patch/item/:id', todoControllers.editItem); // Edit Item name

module.exports = router;