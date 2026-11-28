const router = require('express').Router();
const { body, param } = require('express-validator');
const c = require('../controllers/memberController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const { joinLimiter } = require('../middleware/rateLimit');

router.post(
  '/',
  joinLimiter,
  [
    body('name').trim().isLength({ min: 2, max: 80 }).withMessage('Enter your name'),
    body('email').isEmail().withMessage('Enter a valid email').normalizeEmail(),
    body('phone').trim().isLength({ min: 7, max: 20 }).withMessage('Enter a valid phone'),
    body('plan').optional().isIn(['Basic', 'Pro', 'Elite']),
    body('goal').optional().trim().isLength({ max: 100 }),
    body('message').optional().trim().isLength({ max: 500 }),
    validate,
  ],
  c.createMember
);

router.get('/', auth, c.getMembers);
router.patch(
  '/:id/status',
  auth,
  [param('id').isMongoId(), body('status').isIn(['new', 'contacted', 'joined']), validate],
  c.updateStatus
);
router.delete('/:id', auth, [param('id').isMongoId(), validate], c.deleteMember);

module.exports = router;