import express from 'express';

import { addDoctor , loginAdmin} from '../controllers/adminController.js';
import upload from '../middilewares/multer.js';


const adminRouter=express.Router();
// now we create multiple end points
adminRouter.post('/add-doctor',upload.single('image'),addDoctor);
adminRouter.post('/login',loginAdmin);


export default adminRouter;