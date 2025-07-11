var express = require('express');
var router = express.Router();
var controller = require('../controllers/travel');

/* GET Travel Views. */
router.get('/', controller.travel);

module.exports = router;
