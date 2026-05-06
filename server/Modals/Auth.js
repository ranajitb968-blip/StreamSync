


import mongoose from "mongoose";
const userSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    channelname: { type: String },
    description: { type: String },
    image: { type: String },
    joinedon: { type: Date, default: Date.now },
});

export default mongoose.model("User", userSchema);