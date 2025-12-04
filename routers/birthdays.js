const express = require('express')
const router = express.Router();
const birthdayController = require('../controller/birthdays')


router.get('/',birthdayController.getbirthdays);


module.exports = router;