import mongoose from "mongoose";

const LeluconSchema = new mongoose.Schema(
       {
    joke : {
            type: String,  
            required: true,
            trim: true,
    },
    punchline : {
        type: String,
        unique: true,
        required: true,
    },
    category : {
        type: String,
        trim: true, 
        required: true,
        }
    },
    {timestamps: true }
)

const leluconModel = new mongoose.model("Lelucon", LeluconSchema);
export default leluconModel;
