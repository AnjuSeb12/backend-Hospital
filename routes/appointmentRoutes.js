import express from "express"
import {bookAppointment,getAppointments, getDoctorAppointments} from "../controllers/appointmentController.js"
import auth from "../middleware/authMiddleware.js"


const router = express.Router()

router.post("/",auth(["receptionist"]),bookAppointment)
router.get("/",auth(["receptionist","doctor"]),getAppointments)
router.get("/my", auth(["doctor"]), getDoctorAppointments)

export default router