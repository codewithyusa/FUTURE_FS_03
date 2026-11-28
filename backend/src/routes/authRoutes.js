const router = require('express').Router();
const { body } = require('express-validator');
const { login } = require('../controllers/authController');
const validate = require('../middleware/validate');
const { loginLimiter } = require('../middleware/rateLimit');

router.post(
  '/login',
  loginLimiter,
  [body('email').isEmail(), body('password').notEmpty(), validate],
  login
);

module.exports = router;