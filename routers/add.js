const express = require ('express');
const router = express.Router();
const addController = require('../controller/add') ;



router.get('/', addController.getAdd);
router.post('/', addController.postAdd);


module.exports = router ;