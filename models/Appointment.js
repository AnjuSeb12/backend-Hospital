import mongoose from "mongoose"
const appointmentSchema = new mongoose.Schema({

 doctorId:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"Doctor"
 },

 patientName:String,
 mobile:String,
 date:String,
 time:String,

 status:{
  type:String,
  default:"booked"
 }

})

export default mongoose.model("Appointment",appointmentSchema)