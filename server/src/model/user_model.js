import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role:{
        type: String,
        enum: ['employee', 'admin'],
        default: 'employee'
    },
     // 👇 Correct way to reference another collection
    permission: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Permission",
      default: null, // optional
    },
    
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;