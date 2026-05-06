
// server/models/Comment.js
import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  username: String,
  city: String,
  text: String,
  likes: { type: Number, default: 0 },
  dislikes: { type: Number, default: 0 },
});

export default mongoose.model("Comment", commentSchema);