import { Router } from "express";
import categoryController from "../controllers/categoryController.js";

const router = Router()


router.post("/creates" , categoryController.CreateCategory)
router.get("api/categories" , categoryController.GetAll )
router.delete("api/categories" , categoryController.Delete )
router.patch("api/categories" , categoryController.Update )

export default router
