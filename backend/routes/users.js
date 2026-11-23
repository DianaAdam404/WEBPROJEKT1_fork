//var express = require('express');
import express from 'express';
import userController from '../controllers/userController.js';
import { authenticateToken } from '../middleware/authJWT.js';
const router = express.Router();
const authRouter = express.Router();

authRouter.post('/reg', userController.create);
authRouter.post('/login', userController.login);
authRouter.post('/refresh-token', userController.refreshToken);
authRouter.post('/logout', userController.logout);
authRouter.get('/profil', authenticateToken, userController.profile);

router.use(authRouter);
router.get('/', userController.getAll);
router.get('/test', authenticateToken, userController.test);
router.get('/:id', userController.getById);

router.post('/', userController.create);

export { authRouter };
export default router;
