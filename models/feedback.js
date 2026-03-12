import mongoose from "mongoose";

const FeedbackSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    default: "user not provide mail"
  },
  message: {
    type: String,
    required: true
  }
})

const Feedbacks = mongoose.model("FeedBacks", FeedbackSchema);

export default Feedbacks;