require("../UserModel/userModel")
const mongoose=require('mongoose')
const db_connection=mongoose.connect('mongodb+srv://donaldoko17_db_user:lpkznZvaIX22b5Mo@cluster0.bq57jcn.mongodb.net/Dmern?appName=Cluster0').then(()=>{
    console.log('successfull')
}).catch((error)=>{
    console.log(error)
})


module.exports=db_connection