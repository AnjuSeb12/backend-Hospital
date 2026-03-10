export const generateSlots=(start,end,duration)=>{

 const slots=[]

 let startTime=new Date(`1970-01-01T${start}`)
 let endTime=new Date(`1970-01-01T${end}`)

 while(startTime<endTime){

  slots.push(startTime.toTimeString().slice(0,5))

  startTime=new Date(startTime.getTime()+duration*60000)

 }

 return slots

}