import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    id: {
        type: Number,
        required: true,
        min: 0,
        default: 0,
      },
    image: {
        type: String,
        default: ""
    },
    slug: {
        type: String,
        required: true,
    },
}, {
}

)

export default mongoose.model("Category" , categorySchema)