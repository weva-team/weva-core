const express = require('express');
const router = express.Router();
const { getUserProfile, getAllUsers, updateUserProfile } = require('../controllers/userController');



router.get('/', getAllUsers);

router.get('/:githubHandle', getUserProfile);

router.put('/:githubHandle', updateUserProfile);

module.exports = router;