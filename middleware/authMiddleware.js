import jwt from "jsonwebtoken"

export default function auth(roles=[]){

 return (req,res,next)=>{

  try{

   const authHeader = req.headers.authorization

   if(!authHeader){
    return res.status(401).json("No token")
   }

   const token = authHeader.split(" ")[1]   // Bearer remove

   const decoded = jwt.verify(token,process.env.JWT_SECRET)

   if(roles.length && !roles.includes(decoded.role)){
    return res.status(403).json("Forbidden")
   }

   req.user = decoded

   next()

  }catch(err){

   res.status(401).json("Invalid token")

  }

 }

}