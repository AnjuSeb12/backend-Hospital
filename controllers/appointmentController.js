import Appointment from "../models/Appointment.js"
import Doctor from "../models/Doctor.js"

export const bookAppointment = async(req,res)=>{

 try{

 const {doctorId,date,time}=req.body

 const exist = await Appointment.findOne({
  doctorId,
  date,
  time
 })

 if(exist)
 return res.status(400).json("Slot already booked")

 const appointment = await Appointment.create(req.body)

 res.json(appointment)

 }catch(err){

 res.status(500).json(err)

 }

}

export const getAppointments = async(req,res)=>{

 try{

 const data = await Appointment.find().populate("userId")

 res.json(data)

 }catch(err){

 res.status(500).json(err)

 }

}





export const getDoctorAppointments = async(req,res)=>{

 try{

  const doctor = await Doctor.findOne({
   userId:req.user.id
  })

  if(!doctor){
   return res.status(404).json("Doctor profile not found")
  }

  const appointments = await Appointment
   .find({ doctorId:doctor._id })
   .populate("doctorId")

  res.json(appointments)

 }catch(err){

  console.log(err)
  res.status(500).json("Server error")

 }

}