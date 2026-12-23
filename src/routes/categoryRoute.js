import { Router } from "express";
import categoryController from "../controllers/categoryController.js";

const router = Router()


router.post("/creates" , categoryController.CreateCategory)
router.get("/categorie" , categoryController.GetAll )
router.delete("/categori/:id" , categoryController.Delete )
router.patch("/categories/:id" , categoryController.Update )

export default router
