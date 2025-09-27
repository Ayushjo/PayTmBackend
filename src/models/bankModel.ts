import mongoose,{Schema} from "mongoose";

const bankSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required:true
    },
    balance:{
        type: Number,
        required:true
    }

})

export const Bank = mongoose.model('Bank', bankSchema);