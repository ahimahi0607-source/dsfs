import mongoose from "mongoose";

const productSchema = new mongoose.Schema({


  image: {
    type: String,
    default: ""
},
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  
  date: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true
  }
  
});

export default mongoose.model("Product", productSchema);
