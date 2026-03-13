import mongoose  from "mongoose";
const Adminschema = mongoose.Schema({

    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,

    }
});
const Admins= new mongoose.model("Admins",Adminschema)
export default Admins