import Doctor from "../models/Doctor.js"

export const createDoctor = async(req,res)=>{

 try{

 const doctor = await Doctor.create(req.body)

 res.json(doctor)

 }catch(err){

 res.status(500).json(err)

 }

}

export const getDoctors = async(req,res)=>{

 try{

 const doctors = await Doctor.find()

 res.json(doctors)

 }catch(err){

 res.status(500).json(err)

 }

}