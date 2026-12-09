import express from 'express'
import materialController from '../controllers/materials.js'
import middleware from '../middlewares/materialValidations.js'
import authGuard from '../middlewares/auth.guard.js'
import roleGuard from '../middlewares/role.guard.js'

const router = express.Router()

router
    .get('/materials/:lessonId', authGuard, roleGuard('teacher', 'admin'), materialController.getMaterials)
    .post('/materials', authGuard, roleGuard('teacher'),middleware.addMaterialMiddle, materialController.addMaterial)
    .patch("/materials/:materialId",authGuard,roleGuard("teacher", "admin"),middleware.updateMaterialMiddle,materialController.updateMaterial)
    .delete("/materials/:materialId",authGuard,roleGuard("teacher", "admin"),materialController.deleteMaterial);


export default router
