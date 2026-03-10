import mongoose from "mongoose"

const doctorSchema = new mongoose.Schema({

 userId:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"User"
 },

 name:String,
 department:String,
 startTime:String,
 endTime:String,
 slotDuration:Number

})

export default mongoose.model("Doctor",doctorSchema)