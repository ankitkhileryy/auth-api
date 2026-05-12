const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, changePassword, deleteAccount } = require('../controllers/user.controller');
const { changePasswordValidator } = require('../validators/auth.validator');
const { protect } = require('../middlewares/auth.middleware');

router.use(protect);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.put('/change-password', changePasswordValidator, changePassword);
router.delete('/account', deleteAccount);

module.exports = router;
