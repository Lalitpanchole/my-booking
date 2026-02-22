import mongoose from "mongoose";
const expertSchema = new mongoose.Schema({
  name:{
    type: String,
    required: true,
    minLength: 3,
  },
  name:{
    type: String,
    required: true,
    minLength: 3,
  },
  category:{
    type: String,
    required: true,

  },
   experience:{
    type: String,
    required: true,
   
  },
     rating:{
    type: String,
    required: true,
  },
  availableSlots: [
    {
      date: String,
      times: [String]
    }
  ]
})
export default mongoose.model("Expert", expertSchema);