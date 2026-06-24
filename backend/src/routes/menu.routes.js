const express = require('express');
const { getMenu, getMenuItemById } = require('../controllers/menu.controller');

const router = express.Router();

router.get('/', getMenu);
router.get('/:id', getMenuItemById);

module.exports = router;
