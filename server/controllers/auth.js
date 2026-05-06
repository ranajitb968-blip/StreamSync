

import mongoose from 'mongoose';
import users from '../Modals/Auth.js';

export const login = async (req, res) => {
  const { email, name, image, password } = req.body;

  try {

    const existingUser = await users.findOne({ email });

    if (!existingUser) {

      const newUser = new users({ name, email, image, password });
      await newUser.save();

      res.status(200).json({ result: newUser });

    } else {

      res.status(200).json({ result: existingUser });

    }

  } catch (error) {

    res.status(500).json({ message: "Something went wrong" });

  }
};

export const updateprofile = async (req, res) => {
  const {id: _id} = req.params;
  const{channelname, description} = req.body;
if(!mongoose.Types.ObjectId.isValid(_id)){
  return res.status(200).json({message:"user unavailable"});
}
try{
  const updatedata = await users.findByIdAndUpdate(
    _id,{
      $set:{
        channelname: channelname,
        description: description,
      },
    },
      {new: true}
    );
    if(!updatedata){
      return res.status(404).json({message:"user not found"});
    }

    return res.status(201).json(updatedata);
  }catch(error){
    return res.status(500).json({message:"Something went wrong"});
    }
}

