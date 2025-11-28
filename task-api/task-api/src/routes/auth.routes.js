const router = require('express').Router();
const validator = require('express-joi-validation').createValidator({});
const { registerSchema, loginSchema } = require('../validators/auth.validator');
const authController = require('../controllers/auth.controller');

router.post('/register', validator.body(registerSchema), authController.register);
router.post('/login', validator.body(loginSchema), authController.login);

module.exports = router;
