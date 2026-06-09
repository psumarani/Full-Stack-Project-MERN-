import express from 'express';
import { addMenu, updateMenu, deleteMenu } from '../controllers/menuController.js';
import validate from '../middlewares/validateRequest.js';
import { addMenuSchema, updateMenuSchema, deleteMenuSchema } from '../validators/menuValidator.js';

const router = express.Router();

router.post('/add-menu', validate(addMenuSchema, 'body'), addMenu);
router.put('/update-menu', validate(updateMenuSchema, 'body'), updateMenu);
router.delete('/delete-menu', validate(deleteMenuSchema, 'body'), deleteMenu);

export default router;
