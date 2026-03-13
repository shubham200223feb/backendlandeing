import Feedbacks from "../models/feedback.js";

export const feedback = async (req, res) => {

  const { name, email, message } = req.body;

  try {

    if (email === "") {
      email = "user not provide mail";
    }

    const insertdata = await Feedbacks.create({
      name,
      email,
      message
    });

    return res.status(201).json({
      success: true,
      message: "Feedback successfully added in database"
    });

  } catch (err) {

    console.log("Error while adding feedback in database", err);

    return res.status(500).json({
      success: false,
      message: "Error while adding data in database",
      error: err.message
    });

  }

}
export const feedbackdata=async(req,res)=>{
  try{
const data= await Feedbacks.find();
return res.status(200).json({success:true,message:"findeing all data sucessfully " ,data:data})

  }catch(err){
return res.status(500).json({success:false,message:"server error while get data from database"})
  }
}