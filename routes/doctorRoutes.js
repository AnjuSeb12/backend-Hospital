import express from "express"
import {createDoctor,getDoctors} from "../controllers/doctorController.js"
import auth from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/",auth(["superadmin"]),createDoctor)
router.get("/",auth(["superadmin","receptionist"]),getDoctors)

export default router