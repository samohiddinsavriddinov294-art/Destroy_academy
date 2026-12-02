import express from "express";
import adminController from "../controllers/admins.js";
import middleware from '../middlewares/validations.js'

const router = express.Router();

router
    .get('/admins/all', adminController.getAllAdmins)
    .post("/admins",middleware.createAdmin, adminController.createAdmin)
    .put('/admins/:adminId', middleware.updateAdminMiddle, adminController.updateAdmin)
    .delete('/admins/:adminId', adminController.deleteAdmin)

export default router;
