

import mongoose from "mongoose";
const videochema = mongoose.Schema({
   videotitle: {type: String, required:true },
   filename: {type: String, required:true },
   filetype: {type: String, required:true },
    filename  : {type: String, required:true },
   filepath: {type: String, required:true },
   filesize: {type: String, required:true },
   videochannel: {type: String, required:true },

    Like: {type: number, required:true },
    views: {type: number, default: 0  },
    uploader: {type: String },
},
{
    timestamps: true,
   
}) ;
export default mongoose.model("video",videochema);